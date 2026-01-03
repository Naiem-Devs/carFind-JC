// <!-- ====== SCROLL TO TOP SCRIPT ====== -->
var scrollToTopBtn = document.querySelector(".scrollToTopBtn");
var rootElement = document.documentElement;

function handleScroll() {
	// Do something on scroll - 0.15 is the percentage the page has to scroll before the button appears
	// This can be changed - experiment
	var scrollTotal = rootElement.scrollHeight - rootElement.clientHeight;
	if (rootElement.scrollTop / scrollTotal > 0.02) {
		// Show button
		scrollToTopBtn.classList.add("showBtn");
	} else {
		// Hide button
		scrollToTopBtn.classList.remove("showBtn");
	}
}

function scrollToTop() {
	// Scroll to top logic
	rootElement.scrollTo({
		top: 0,
		behavior: "smooth",
	});
}
scrollToTopBtn.addEventListener("click", scrollToTop);
document.addEventListener("scroll", handleScroll);

// for nice select
$(document).ready(function () {
	// nice select active
	$("select").niceSelect();

	// sidebar toggle
	$(".sidebar-toggle-btn").click(function () {
		$(".sidebar").toggleClass("active");
		$(".overlay").addClass("active");
	});
	$(".overlay, .sidebar-close").click(function () {
		$(".sidebar, .overlay").removeClass("active");
	});
});

$(document).ready(function () {
	const suggestions = ["טויוטה קורולה", "יונדאי איוניק", "מאזדה 3", "קיה פיקנטו", "רכב משפחתי בזול", "רכב חשמלי זול"];

	$("#searchInput").on("focus input", function () {
		let inputVal = $(this).val().toLowerCase();
		let matched = suggestions.filter((item) => item.toLowerCase().includes(inputVal));

		if (matched.length > 0) {
			let listItems = matched.map((item) => `<li>${item}</li>`).join("");
			$("#searchSuggestions").html(listItems).show();
		} else {
			$("#searchSuggestions").hide();
		}
	});

	// Click on suggestion
	$("#searchSuggestions").on("click", "li", function () {
		$("#searchInput").val($(this).text());
		$("#searchSuggestions").hide();
	});

	// Hide suggestions when clicking outside
	$(document).on("click", function (e) {
		if (!$(e.target).closest(".header-search-div").length) {
			$("#searchSuggestions").hide();
		}
	});
});

$(document).ready(function () {
	const suggestions = ["טויוטה קורולה", "יונדאי איוניק", "מאזדה 3", "קיה פיקנטו", "רכב משפחתי בזול", "רכב חשמלי זול"];

	$("#searchInput1").on("focus input", function () {
		let inputVal = $(this).val().toLowerCase();
		let matched = suggestions.filter((item) => item.toLowerCase().includes(inputVal));

		if (matched.length > 0) {
			let listItems = matched.map((item) => `<li>${item}</li>`).join("");
			$("#searchSuggestions1").html(listItems).show();
		} else {
			$("#searchSuggestions1").hide();
		}
	});

	// Click on suggestion
	$("#searchSuggestions1").on("click", "li", function () {
		$("#searchInput1").val($(this).text());
		$("#searchSuggestions1").hide();
	});

	// Hide suggestions when clicking outside
	$(document).on("click", function (e) {
		if (!$(e.target).closest(".header-search-div").length) {
			$("#searchSuggestions1").hide();
		}
	});
});

