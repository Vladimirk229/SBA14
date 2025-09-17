The project structure is copied from the instructions and is basically similar to those of other assignments from Modules 14 and 13. The files passport.js and githubRoutes.js are copied from the lesson 4 with little adaptations to this SBA. Also I have the User and Bookmark models, the routes folder with endpoints, auth.js for handling the work with JWT tokens. Much of the code in some files was copied from the previous projects to make the process of development faster and to follow the DRY (Don't Repeat Yourself) principle (not fully copied to adapt it to the needs of this project).
The main program is in the server.js file which also displays the endopints (which I tested in Postman):
console.log(`Local Register: http://localhost:${PORT}/api/users/register`);
console.log(`Local Login: http://localhost:${PORT}/api/users/login`);
console.log(`GitHub Login: http://localhost:${PORT}/api/users/auth/github`);
console.log(`Bookmarks: http://localhost:${PORT}/api/bookmarks`);
