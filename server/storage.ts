import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";
import {
  courses,
  requirements,
  completedCourses,
  semesterPlans,
  planCourses,
  advisorChats,
  advisorMessages,
  type Course,
  type InsertCourse,
  type Requirement,
  type InsertRequirement,
  type CompletedCourse,
  type InsertCompletedCourse,
  type SemesterPlan,
  type InsertSemesterPlan,
  type PlanCourse,
  type InsertPlanCourse,
  type AdvisorChat,
  type InsertAdvisorChat,
  type AdvisorMessage,
  type InsertAdvisorMessage,
  type CourseWithEligibility,
  type SemesterPlanWithCourses,
  type PlanCourseWithDetails,
} from "@shared/schema";

export interface IStorage {
  // Courses
  getAllCourses(): Promise<Course[]>;
  getCourse(id: number): Promise<Course | undefined>;
  getCourseByCode(code: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  getCoursesWithEligibility(userId: string): Promise<CourseWithEligibility[]>;
  getEligibleCourses(userId: string): Promise<Course[]>;

  // Requirements
  getRequirements(userId: string): Promise<Requirement[]>;
  createRequirement(req: InsertRequirement): Promise<Requirement>;
  updateRequirement(id: number, completedCredits: number): Promise<Requirement | undefined>;

  // Completed Courses
  getCompletedCourses(userId: string): Promise<(CompletedCourse & { course: Course })[]>;
  addCompletedCourse(data: InsertCompletedCourse): Promise<CompletedCourse>;
  removeCompletedCourse(id: number): Promise<void>;
  getCompletedCourseCodes(userId: string): Promise<string[]>;

  // Semester Plans
  getPlans(userId: string): Promise<SemesterPlanWithCourses[]>;
  getPlan(id: number): Promise<SemesterPlanWithCourses | undefined>;
  createPlan(plan: InsertSemesterPlan): Promise<SemesterPlan>;
  deletePlan(id: number): Promise<void>;
  setActivePlan(userId: string, planId: number): Promise<void>;

  // Plan Courses
  addCourseToPlan(data: InsertPlanCourse): Promise<PlanCourse>;
  removeCourseFromPlan(planCourseId: number): Promise<void>;

  // Advisor Chats
  getAdvisorChats(userId: string): Promise<AdvisorChat[]>;
  getAdvisorChat(id: number): Promise<(AdvisorChat & { messages: AdvisorMessage[] }) | undefined>;
  createAdvisorChat(data: InsertAdvisorChat): Promise<AdvisorChat>;
  deleteAdvisorChat(id: number): Promise<void>;

  // Advisor Messages
  addAdvisorMessage(data: InsertAdvisorMessage): Promise<AdvisorMessage>;

  // Stats
  getStats(userId: string): Promise<{
    totalCredits: number;
    completedCredits: number;
    completedCourses: number;
    upcomingCourses: number;
  }>;

  // Ownership checks
  userOwnsCompletedCourse(userId: string, id: number): Promise<boolean>;
  userOwnsPlan(userId: string, planId: number): Promise<boolean>;
  userOwnsChat(userId: string, chatId: number): Promise<boolean>;

  // Seed
  seedCourses(): Promise<void>;
  seedRequirements(userId: string): Promise<void>;
}

class DatabaseStorage implements IStorage {
  // Courses
  async getAllCourses(): Promise<Course[]> {
    return db.select().from(courses);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async getCourseByCode(code: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.code, code));
    return course;
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const [created] = await db.insert(courses).values(course).returning();
    return created;
  }

  async getCoursesWithEligibility(userId: string): Promise<CourseWithEligibility[]> {
    const allCourses = await this.getAllCourses();
    const completedCodes = await this.getCompletedCourseCodes(userId);

    return allCourses.map(course => {
      const isCompleted = completedCodes.includes(course.code);
      const prerequisites = course.prerequisites || [];
      const missingPrereqs = prerequisites.filter(p => !completedCodes.includes(p));
      const isEligible = missingPrereqs.length === 0;

      return {
        ...course,
        isEligible,
        isCompleted,
        blockedBy: missingPrereqs.length > 0 ? missingPrereqs : undefined,
      };
    });
  }

  async getEligibleCourses(userId: string): Promise<Course[]> {
    const coursesWithElig = await this.getCoursesWithEligibility(userId);
    return coursesWithElig.filter(c => c.isEligible && !c.isCompleted);
  }

  // Requirements
  async getRequirements(userId: string): Promise<Requirement[]> {
    return db.select().from(requirements).where(eq(requirements.userId, userId));
  }

  async createRequirement(req: InsertRequirement): Promise<Requirement> {
    const [created] = await db.insert(requirements).values(req).returning();
    return created;
  }

  async updateRequirement(id: number, completedCredits: number): Promise<Requirement | undefined> {
    const [updated] = await db
      .update(requirements)
      .set({ completedCredits })
      .where(eq(requirements.id, id))
      .returning();
    return updated;
  }

  // Completed Courses
  async getCompletedCourses(userId: string): Promise<(CompletedCourse & { course: Course })[]> {
    const completed = await db.select().from(completedCourses).where(eq(completedCourses.userId, userId));
    const result = [];
    for (const cc of completed) {
      const course = await this.getCourse(cc.courseId);
      if (course) {
        result.push({ ...cc, course });
      }
    }
    return result;
  }

  async addCompletedCourse(data: InsertCompletedCourse): Promise<CompletedCourse> {
    const [created] = await db.insert(completedCourses).values(data).returning();
    return created;
  }

  async removeCompletedCourse(id: number): Promise<void> {
    await db.delete(completedCourses).where(eq(completedCourses.id, id));
  }

  async getCompletedCourseCodes(userId: string): Promise<string[]> {
    const completed = await this.getCompletedCourses(userId);
    return completed.map(c => c.course.code);
  }

  // Semester Plans
  async getPlans(userId: string): Promise<SemesterPlanWithCourses[]> {
    const plans = await db.select().from(semesterPlans).where(eq(semesterPlans.userId, userId)).orderBy(desc(semesterPlans.createdAt));
    const result: SemesterPlanWithCourses[] = [];
    
    for (const plan of plans) {
      const pCourses = await db.select().from(planCourses).where(eq(planCourses.planId, plan.id));
      const coursesWithDetails: PlanCourseWithDetails[] = [];
      let totalCredits = 0;
      let totalDifficulty = 0;

      for (const pc of pCourses) {
        const course = await this.getCourse(pc.courseId);
        if (course) {
          coursesWithDetails.push({ ...pc, course });
          totalCredits += course.credits;
          totalDifficulty += course.difficulty || 3;
        }
      }

      result.push({
        ...plan,
        courses: coursesWithDetails,
        totalCredits,
        difficultyScore: coursesWithDetails.length > 0 ? totalDifficulty / coursesWithDetails.length : 0,
      });
    }

    return result;
  }

  async getPlan(id: number): Promise<SemesterPlanWithCourses | undefined> {
    const [plan] = await db.select().from(semesterPlans).where(eq(semesterPlans.id, id));
    if (!plan) return undefined;

    const pCourses = await db.select().from(planCourses).where(eq(planCourses.planId, id));
    const coursesWithDetails: PlanCourseWithDetails[] = [];
    let totalCredits = 0;
    let totalDifficulty = 0;

    for (const pc of pCourses) {
      const course = await this.getCourse(pc.courseId);
      if (course) {
        coursesWithDetails.push({ ...pc, course });
        totalCredits += course.credits;
        totalDifficulty += course.difficulty || 3;
      }
    }

    return {
      ...plan,
      courses: coursesWithDetails,
      totalCredits,
      difficultyScore: coursesWithDetails.length > 0 ? totalDifficulty / coursesWithDetails.length : 0,
    };
  }

  async createPlan(plan: InsertSemesterPlan): Promise<SemesterPlan> {
    const [created] = await db.insert(semesterPlans).values(plan).returning();
    return created;
  }

  async deletePlan(id: number): Promise<void> {
    await db.delete(planCourses).where(eq(planCourses.planId, id));
    await db.delete(semesterPlans).where(eq(semesterPlans.id, id));
  }

  async setActivePlan(userId: string, planId: number): Promise<void> {
    await db.update(semesterPlans).set({ isActive: false }).where(eq(semesterPlans.userId, userId));
    await db.update(semesterPlans).set({ isActive: true }).where(eq(semesterPlans.id, planId));
  }

  // Plan Courses
  async addCourseToPlan(data: InsertPlanCourse): Promise<PlanCourse> {
    const [created] = await db.insert(planCourses).values(data).returning();
    return created;
  }

  async removeCourseFromPlan(planCourseId: number): Promise<void> {
    await db.delete(planCourses).where(eq(planCourses.id, planCourseId));
  }

  // Advisor Chats
  async getAdvisorChats(userId: string): Promise<AdvisorChat[]> {
    return db.select().from(advisorChats).where(eq(advisorChats.userId, userId)).orderBy(desc(advisorChats.createdAt));
  }

  async getAdvisorChat(id: number): Promise<(AdvisorChat & { messages: AdvisorMessage[] }) | undefined> {
    const [chat] = await db.select().from(advisorChats).where(eq(advisorChats.id, id));
    if (!chat) return undefined;
    const msgs = await db.select().from(advisorMessages).where(eq(advisorMessages.chatId, id));
    return { ...chat, messages: msgs };
  }

  async createAdvisorChat(data: InsertAdvisorChat): Promise<AdvisorChat> {
    const [created] = await db.insert(advisorChats).values(data).returning();
    return created;
  }

  async deleteAdvisorChat(id: number): Promise<void> {
    await db.delete(advisorMessages).where(eq(advisorMessages.chatId, id));
    await db.delete(advisorChats).where(eq(advisorChats.id, id));
  }

  // Advisor Messages
  async addAdvisorMessage(data: InsertAdvisorMessage): Promise<AdvisorMessage> {
    const [created] = await db.insert(advisorMessages).values(data).returning();
    return created;
  }

  // Stats
  async getStats(userId: string): Promise<{
    totalCredits: number;
    completedCredits: number;
    completedCourses: number;
    upcomingCourses: number;
  }> {
    const completed = await this.getCompletedCourses(userId);
    const completedCredits = completed.reduce((acc, c) => acc + c.course.credits, 0);
    const plans = await this.getPlans(userId);
    const activePlan = plans.find(p => p.isActive);

    return {
      totalCredits: 120, // Default degree requirement
      completedCredits,
      completedCourses: completed.length,
      upcomingCourses: activePlan?.courses.length || 0,
    };
  }

  // Ownership checks
  async userOwnsCompletedCourse(userId: string, id: number): Promise<boolean> {
    const [record] = await db.select().from(completedCourses).where(and(eq(completedCourses.id, id), eq(completedCourses.userId, userId)));
    return !!record;
  }

  async userOwnsPlan(userId: string, planId: number): Promise<boolean> {
    const [record] = await db.select().from(semesterPlans).where(and(eq(semesterPlans.id, planId), eq(semesterPlans.userId, userId)));
    return !!record;
  }

  async userOwnsChat(userId: string, chatId: number): Promise<boolean> {
    const [record] = await db.select().from(advisorChats).where(and(eq(advisorChats.id, chatId), eq(advisorChats.userId, userId)));
    return !!record;
  }

  // Seed data
  async seedCourses(): Promise<void> {
    const existingCourses = await this.getAllCourses();
    if (existingCourses.length > 0) return;

    const seedData: InsertCourse[] = [
      // Core CS courses
      { code: "CS101", name: "Introduction to Computer Science", credits: 3, category: "Core", difficulty: 2, prerequisites: [], description: "Fundamentals of programming and computational thinking" },
      { code: "CS201", name: "Data Structures", credits: 3, category: "Core", difficulty: 3, prerequisites: ["CS101"], description: "Arrays, linked lists, trees, graphs, and algorithms" },
      { code: "CS202", name: "Computer Organization", credits: 3, category: "Core", difficulty: 3, prerequisites: ["CS101"], description: "Hardware-software interface and assembly language" },
      { code: "CS301", name: "Algorithms", credits: 3, category: "Core", difficulty: 4, prerequisites: ["CS201", "MATH201"], description: "Algorithm design, analysis, and complexity theory" },
      { code: "CS302", name: "Operating Systems", credits: 3, category: "Core", difficulty: 4, prerequisites: ["CS201", "CS202"], description: "Process management, memory, and file systems" },
      { code: "CS303", name: "Database Systems", credits: 3, category: "Core", difficulty: 3, prerequisites: ["CS201"], description: "Relational databases, SQL, and database design" },
      { code: "CS401", name: "Software Engineering", credits: 3, category: "Core", difficulty: 3, prerequisites: ["CS301"], description: "Software development methodologies and practices" },
      { code: "CS402", name: "Computer Networks", credits: 3, category: "Core", difficulty: 3, prerequisites: ["CS302"], description: "Network protocols, architecture, and security" },
      
      // Math courses
      { code: "MATH101", name: "Calculus I", credits: 4, category: "Mathematics", difficulty: 3, prerequisites: [], description: "Limits, derivatives, and integrals" },
      { code: "MATH102", name: "Calculus II", credits: 4, category: "Mathematics", difficulty: 4, prerequisites: ["MATH101"], description: "Integration techniques and series" },
      { code: "MATH201", name: "Discrete Mathematics", credits: 3, category: "Mathematics", difficulty: 3, prerequisites: ["MATH101"], description: "Logic, sets, relations, and graph theory" },
      { code: "MATH301", name: "Linear Algebra", credits: 3, category: "Mathematics", difficulty: 3, prerequisites: ["MATH102"], description: "Matrices, vector spaces, and eigenvalues" },
      { code: "STAT201", name: "Probability and Statistics", credits: 3, category: "Mathematics", difficulty: 3, prerequisites: ["MATH102"], description: "Probability theory and statistical methods" },
      
      // Electives
      { code: "CS410", name: "Machine Learning", credits: 3, category: "Elective", difficulty: 4, prerequisites: ["CS301", "MATH301", "STAT201"], description: "Supervised and unsupervised learning algorithms" },
      { code: "CS411", name: "Artificial Intelligence", credits: 3, category: "Elective", difficulty: 4, prerequisites: ["CS301"], description: "Search, planning, and reasoning systems" },
      { code: "CS412", name: "Computer Graphics", credits: 3, category: "Elective", difficulty: 4, prerequisites: ["CS201", "MATH301"], description: "3D rendering and visualization" },
      { code: "CS413", name: "Web Development", credits: 3, category: "Elective", difficulty: 2, prerequisites: ["CS201"], description: "Full-stack web application development" },
      { code: "CS414", name: "Mobile Development", credits: 3, category: "Elective", difficulty: 3, prerequisites: ["CS201"], description: "iOS and Android app development" },
      { code: "CS415", name: "Cybersecurity", credits: 3, category: "Elective", difficulty: 4, prerequisites: ["CS302", "CS402"], description: "Security principles and cryptography" },
      
      // General Education
      { code: "ENG101", name: "English Composition", credits: 3, category: "General Education", difficulty: 2, prerequisites: [], description: "Academic writing and communication" },
      { code: "ENG102", name: "Technical Writing", credits: 3, category: "General Education", difficulty: 2, prerequisites: ["ENG101"], description: "Professional and technical communication" },
      { code: "PHIL101", name: "Introduction to Philosophy", credits: 3, category: "General Education", difficulty: 2, prerequisites: [], description: "Critical thinking and ethics" },
      { code: "PHYS101", name: "Physics I", credits: 4, category: "General Education", difficulty: 3, prerequisites: ["MATH101"], description: "Mechanics and thermodynamics" },
      { code: "ECON101", name: "Principles of Economics", credits: 3, category: "General Education", difficulty: 2, prerequisites: [], description: "Microeconomics and macroeconomics basics" },
    ];

    for (const course of seedData) {
      await this.createCourse(course);
    }
  }

  async seedRequirements(userId: string): Promise<void> {
    const existing = await this.getRequirements(userId);
    if (existing.length > 0) return;

    const reqs: InsertRequirement[] = [
      { userId, category: "Core", requiredCredits: 24, completedCredits: 0, description: "Required computer science courses" },
      { userId, category: "Mathematics", requiredCredits: 17, completedCredits: 0, description: "Math and statistics courses" },
      { userId, category: "Elective", requiredCredits: 18, completedCredits: 0, description: "Technical electives in your focus area" },
      { userId, category: "General Education", requiredCredits: 15, completedCredits: 0, description: "Humanities, social sciences, and communication" },
    ];

    for (const req of reqs) {
      await this.createRequirement(req);
    }
  }
}

export const storage = new DatabaseStorage();
