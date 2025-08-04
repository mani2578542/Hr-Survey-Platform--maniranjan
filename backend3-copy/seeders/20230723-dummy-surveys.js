// module.exports = {
//   up: async (queryInterface, Sequelize) => {
//     const surveys = await queryInterface.bulkInsert('Surveys', [
//       { title: 'Employee Engagement', description: 'Measure engagement', createdAt: new Date(), updatedAt: new Date() },
//       { title: 'Workplace Satisfaction', description: 'Measure satisfaction', createdAt: new Date(), updatedAt: new Date() },
//       { title: 'Burnout Check', description: 'Check burnout levels', createdAt: new Date(), updatedAt: new Date() },
//     ], { returning: true });

//     await queryInterface.bulkInsert('SurveyQuestions', [
//       { surveyId: 1, questionText: 'How motivated do you feel at work?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 1, questionText: 'Do you feel your work is valued?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 1, questionText: 'Are you satisfied with your work-life balance?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 2, questionText: 'How satisfied are you with your job role?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 2, questionText: 'Is your workplace environment supportive?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 2, questionText: 'Do you get enough feedback from your manager?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 2, questionText: 'Would you recommend our company to a friend?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 3, questionText: 'Do you feel exhausted at the end of the day?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 3, questionText: 'Do you have trouble concentrating at work?', createdAt: new Date(), updatedAt: new Date() },
//       { surveyId: 3, questionText: 'Do you feel cynical or negative at work?', createdAt: new Date(), updatedAt: new Date() },
//     ]);
//   },
//   down: async (queryInterface) => {
//     await queryInterface.bulkDelete('SurveyQuestions', null, {});
//     await queryInterface.bulkDelete('Surveys', null, {});
//   }
// };


module.exports = {
  up: async (queryInterface, Sequelize) => {
    const now = new Date();

    const surveys = await queryInterface.bulkInsert('Surveys', [
      { title: 'Engagement Survey', description: 'Quick pulse survey on motivation, leadership, and retention.', createdAt: now, updatedAt: now },
      { title: 'Leadership Behavior & Employee Morale Survey', description: 'Assess how leadership impacts morale and motivation.', createdAt: now, updatedAt: now },
      { title: 'Company Culture Assessment Survey', description: 'Evaluate cultural alignment, values, and inclusivity.', createdAt: now, updatedAt: now },
      { title: 'Individual Alignment Survey', description: 'Measure satisfaction, value alignment, and productivity.', createdAt: now, updatedAt: now },
      { title: 'Team Cohesion & Performance Survey', description: 'Evaluate team dynamics, communication, and effectiveness.', createdAt: now, updatedAt: now }
    ], { returning: true });

    await queryInterface.bulkInsert('SurveyQuestions', [

      // Engagement Survey (ID 1)
      { surveyId: 1, questionText: 'I find my work meaningful and fulfilling.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'Most days, I feel motivated to do my best work.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'My direct manager provides the support and feedback I need to do my job well.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'Senior leaders communicate a clear vision and demonstrate the values of this company.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'I feel a sense of belonging on my team and within the company culture.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'My ideas and contributions are valued and recognized in this organization.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'In the last month, I have received praise or recognition for good work.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'I have opportunities to learn new skills and grow in my career here.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'I can see a clear path for advancement or promotion for myself at this company.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'I intend to be working at [Company] one year from now.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'I would recommend [Company] to a friend as a great place to work.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 1, questionText: 'What is the #1 thing that keeps you motivated to stay at [Company]? What could we improve?', type: 'text', createdAt: now, updatedAt: now },

      // Leadership Survey (ID 2)
      { surveyId: 2, questionText: 'My immediate manager treats employees with respect and fairness.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Leaders at our organization clearly communicate company goals and expectations.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'My manager is approachable and easy to talk to.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Leadership consistently demonstrates the company\'s core values.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'My manager actively listens to my ideas and concerns.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Senior leadership shows appreciation for employees\' contributions.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Leaders handle conflict and difficult situations effectively and fairly.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'I regularly receive constructive feedback from my manager that helps me improve.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Leadership behavior positively impacts my motivation to do my best work.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'I feel valued and recognized by the leadership at my organization.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'I trust the decisions made by the senior leadership team.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'My morale at work is positively influenced by the support I receive from leadership.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'I am likely to recommend this company as a good place to work based on leadership behavior.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Leadership actions contribute positively to my overall job satisfaction.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'What specific leadership behaviors positively influence your morale at work?', type: 'text', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'Are there any leadership behaviors that negatively impact your morale or motivation? Please describe briefly.', type: 'text', createdAt: now, updatedAt: now },
      { surveyId: 2, questionText: 'What could leadership do differently to enhance employee morale?', type: 'text', createdAt: now, updatedAt: now },

      // Culture Survey (ID 3)
      { surveyId: 3, questionText: 'The company\'s core values align closely with my personal values.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'The company culture makes me feel included and valued.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'Information flows openly and transparently across all levels of our organization.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'Cross-team collaboration is actively encouraged and supported.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'Our organizational culture supports adaptability and innovation.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'My contributions to the organization are regularly recognized and appreciated.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'The company actively prioritizes employee health and well-being.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'Leaders consistently demonstrate behaviors that reflect the organization\'s stated culture.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'The culture actively supports my professional growth and learning.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'Overall, I am satisfied with the company’s culture.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 3, questionText: 'What aspect of our company culture do you value most, and where do you see room for improvement?', type: 'text', createdAt: now, updatedAt: now },

      // Individual Alignment Survey (ID 4)
      { surveyId: 4, questionText: 'I feel genuinely happy and satisfied with my current role.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'My work feels meaningful and aligns with my personal purpose.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'My values align well with the company’s mission and vision.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'The working environment supports my productivity and well-being.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'I have clear objectives and understand what is expected of me.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'My achievements and contributions are regularly recognized and appreciated.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'I consistently feel motivated to give my best effort at work.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'My job allows me to maintain a healthy work-life balance.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'I receive adequate support and resources to perform my job effectively.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'Overall, I feel productive and effective in my current role.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 4, questionText: 'What is one thing that significantly contributes to your job happiness and productivity? Is there something the company can do to better support your satisfaction and effectiveness?', type: 'text', createdAt: now, updatedAt: now },

      // Team Cohesion Survey (ID 5)
      { surveyId: 5, questionText: 'Our team communicates clearly and effectively.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Team members consistently collaborate and support each other.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'When conflicts arise, they are resolved constructively and efficiently.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'There is a high level of trust among team members.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Every team member clearly understands their responsibilities and roles.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Our team environment is supportive and encourages open dialogue.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Our team is aligned with common goals and objectives.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Our team effectively makes decisions together.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Together, our team consistently achieves high productivity.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'Team morale is generally high and positive.', type: 'scale', createdAt: now, updatedAt: now },
      { surveyId: 5, questionText: 'What contributes most significantly to our team’s cohesion and performance? What can we improve to become an even stronger and more cohesive team?', type: 'text', createdAt: now, updatedAt: now }

    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('SurveyQuestions', null, {});
    await queryInterface.bulkDelete('Surveys', null, {});
  }
};
