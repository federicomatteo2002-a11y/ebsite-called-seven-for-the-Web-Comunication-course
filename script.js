/* JAVASCRIPT OF THE MAIN PAGE */
/* Script for the pop up timer */
<script>
setTimeout(function() {
document.getElementById("myPopup").classList.add("show")}
, 3000);
</script>

function closePopup() {
document.getElementById("myPopup").classList.remove("show");
}