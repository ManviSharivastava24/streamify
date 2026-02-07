import express from "express";
import {protectRoute} from "../middleware/auth.middleware.js";
import {getMyFriends,getRecommendedUsers,sendFriendRequest,acceptFriendRequest,getFriendRequests,getOutgoingFriendReqs} from "../controllers/user.controller.js";
const router =express.Router();
// import { updateProfile } from "../../../frontend/src/lib/api.js";
//apply auth middleware to all routes
router.use(protectRoute);

router.get("/",getRecommendedUsers);
router.get("/friends",getMyFriends);

router.post("/friend-request/:id",sendFriendRequest); 
// router.post("/friend-request/:id/accept",acceptFriendRequest);
router.post(
    "/friend-request/:id/accept",
    acceptFriendRequest
  );
  

router.get("/friend-requests",getFriendRequests);
router.get("/outgoing-friend-requests",getOutgoingFriendReqs);
// router.put("/profile", protectRoute, updateProfile);

export default router;