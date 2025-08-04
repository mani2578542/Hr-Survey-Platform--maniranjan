const router = require('express').Router();
const auth = require('../middleware/auth');
const { createGroup, getGroups, getGroupDetail ,finalgetGroupDetail,getGroupInsight} = require('../controllers/groupController');

router.post('/', auth, createGroup);
router.get('/', auth, getGroups);
router.get('/:groupId', auth, getGroupDetail);
router.get('/:groupId/insight', auth, getGroupInsight);

module.exports = router;