import express from 'express';
import { checkout, fetchLecture, fetchLectures, getAllCourses, getMyCourses, paymentVerification } from '../controllers/course.js';
import { getSingleCourse } from '../controllers/course.js';
import { isAuth } from '../middlewares/isAuth.js';

const router=express.Router();
router.get("/course/all",getAllCourses);
router.get("/course/:id",getSingleCourse);
router.get("/lectures/:id",isAuth,fetchLectures)
router.get("/lecture/:id",isAuth,fetchLecture)
router.get("/mycourse",isAuth,getMyCourses)
router.post("/course/checkout/:id",isAuth,checkout);
router.post("/course/verification/:id",isAuth,paymentVerification);
export default router;