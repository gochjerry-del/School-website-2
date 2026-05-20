// Example JavaScript code for interactive features on the school website
// Function to toggle the visibility of the course details
function toggleCourseDetails(courseId) {
    const courseDetails = document.getElementById(courseId);
    if (courseDetails) {
        courseDetails.style.display = courseDetails.style.display === 'none' ? 'block' : 'none';
    }
}