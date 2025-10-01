/** @format */
const mainContainer = document.querySelector(".main-container");
const languageLink = document.querySelectorAll(".language-link");
const themeToggle = document.querySelector(".toggle_mode");
const body = document.body;
const navbarContainerEl = document.querySelector(".navbar-container");
const navLink = document.querySelectorAll(".nav-link");
const listLink = document.querySelectorAll(".list-link");
const searchIcon = document.querySelector(".search-icon");
// const mode = document.querySelector(".mode");
const menuPage = document.getElementById("menu-page");
const menuContainer = document.querySelector(".menu-container");
const caret = document.getElementsByClassName("fa fa-caret-down")[0];
const iconSearchForm = document.getElementById("iconSearchForm");
const closeSearch = document.querySelector(".close-search");
const formSelect = document.querySelector(".form-select");
const see_more = document.querySelector(".see_more");
const caption = document.querySelector(".see_more_caption");
const serviceContainer = document.querySelector(".all_our_service_container");
const serviceInput = document.querySelector(".serviceInput");
const toggle_mode_icon = document.querySelector(".fa-toggle-on");
const service_caption = document.querySelector(".service_caption");
const service_caption_toggle = document.querySelector(
	".service_caption_toggle"
);
const toggle_on = document.querySelector(".toggle-on");
const toggleSwitch = document.querySelector("#toggleSwitch");
const On_Off = document.querySelector("#On_Off");
const service_component_item = document.querySelectorAll(
	".service_component_item"
);
const signIn_container = document.querySelector(".signIn_container");
const signUp_container = document.querySelector(".signUp_container");
const showPasswordToggleSignIn = document.querySelector("#showPasswordToggleSignIn");
const showPasswordToggSignUp = document.querySelector("#showPasswordToggSignUp")
const signIn_show_password = document.querySelector(".signIn_show_password");
const signUp_show_password = document.querySelector(".signUp_show_password");
const form_section_passwordSignIn = document.querySelector(".signIn_password");
const form_section_passwordSignUp = document.querySelector(".signUp_password");
const signIn = document.querySelector(".signIn");
const signUp = document.querySelector(".signUp");
const backdrop = document.querySelector(".backdrop");
const forget_password = document.querySelector(".forget_password");
console.log(forget_password);
const ResetPassword = document.querySelector(".Reset_password");
console.log(ResetPassword)
const RetunBackTo = document.querySelector(".Retun_backTo");
console.log(RetunBackTo)

// const closeService = document.querySelector(".close");
// console.log(closeService)

// mode.addEventListener("click", () => {
// 	mode.classList.toggle("dark");
// 	if (mode.classList.contains("dark")) {
// 	 navbarContainerEl.style.backgroundColor = "#fff";
// 		mode.innerHTML = `<i class="fa fa-sun-o"></i>`;
//    mode.addEventListener("mouseover", () => {
// 		 mode.style.backgroundColor = "rgba(168, 165, 165, 0.1)";
// 	 })
// 	 mode.addEventListener("mouseout", () => {
// 		 mode.style.backgroundColor = "transparent";
// 	 })
// 		navLinkLight();
// 		listLinkLight();
// 		searchIcon.style.color = "#000";
// 		searchIcon.addEventListener("mouseover", () => {
// 			searchIcon.style.backgroundColor = "rgba(168, 165, 165, 0.1)";
// 		})
// 		searchIcon.addEventListener("mouseout", () => {
// 			searchIcon.style.backgroundColor = "transparent";
// 		})
// 		searchIcon.addEventListener("click", () => {
// 		 closeSearch.style.color = "#000"
// 		 formSelect.style.backgroundColor = "#ffffff"
// 		})

// 	} else {
// 	 navbarContainerEl.style.backgroundColor = "#1d2a35";
// 		mode.innerHTML = `<i class="fa fa-moon-o"></i>`;
// 		navLinkDark()
// 		listLinkDark();
// 		searchIcon.style.color = "#fff";
// 		searchIcon.addEventListener("mouseover", () => {
// 			searchIcon.style.backgroundColor = "rgba(244, 243, 243, 0.1)";
// 		})
// 		searchIcon.addEventListener("mouseout", () => {
// 			searchIcon.style.backgroundColor = "transparent";
// 	})
// 	searchIcon.addEventListener("click", () => {
// 		closeSearch.style.color = "#ffffff"
// 		formSelect.style.backgroundColor = "#282A35"
// 	 })
// 	}
// })

const navLinkLight = () => {
	navLink.forEach((link) => {
		link.style.color = "#000";
		link.addEventListener("mouseover", () => {
			link.style.color = "#ffffff";
		});
		link.addEventListener("mouseout", () => {
			link.style.color = "#000";
		});
	});
};

const navLinkDark = () => {
	navLink.forEach((link) => {
		link.style.color = "#ffffff";
		link.addEventListener("mouseover", () => {
			link.style.color = "#ffffff";
		});
		link.addEventListener("mouseout", () => {
			link.style.color = "#ffffff";
		});
	});
};

const listLinkLight = () => {
	listLink.forEach((item) => {
		item.style.color = "#000";
		item.addEventListener("mouseover", () => {
			item.style.backgroundColor = "rgba(168, 165, 165, 0.1)";
		});
		item.addEventListener("mouseout", () => {
			item.style.backgroundColor = "transparent";
		});
	});
};

const listLinkDark = () => {
	listLink.forEach((item) => {
		item.style.color = "#FFF";
		item.addEventListener("mouseover", () => {
			item.style.backgroundColor = "rgba(244, 243, 243, 0.1)";
		});
		item.addEventListener("mouseout", () => {
			item.style.backgroundColor = "transparent";
		});
	});
};

menuPage.addEventListener("click", () => {
	menuContainer.classList.toggle("display");
	if (menuContainer.classList.contains("display")) {
		menuContainer.style.display = "block";
		caret.className = `fa fa-caret-up`;
	} else if ((menuContainer.style.display = "block")) {
		menuContainer.style.display = "none";
		caret.className = `fa fa-caret-down`;
	}
});

const closeBar = () => {
	menuContainer.classList.toggle("display");
	if (menuContainer.classList.contains("display")) {
		menuContainer.style.display = "block";
		caret.className = `fa fa-caret-up`;
	} else if ((menuContainer.style.display = "block")) {
		menuContainer.style.display = "none";
		caret.className = `fa fa-caret-down`;
	}
};

const searchClose = () => {
	iconSearchForm.style.display = "none";
	closeSearch.style.display = "none";
	navbarContainerEl.style.opacity = 1;
	formSelect.style.zIndex = "0";
};

const popSearch = () => {
	iconSearchForm.style.display = "block";
	navbarContainerEl.style.opacity = 0;
	closeSearch.style.display = "block";
	iconSearchForm.style.zIndex = "99";
	closeSearch.style.zIndex = "99";
	formSelect.style.zIndex = "99";
};

see_more.addEventListener("mouseenter", () => {
	caption.style.display = "block";
});

see_more.addEventListener("mouseleave", () => {
	caption.style.display = "none";
});

see_more.addEventListener("click", () => visibilty());

const visibilty = () => {
	serviceContainer.classList.toggle("display");
	if (serviceContainer.classList.contains("display")) {
		serviceContainer.style.display = "block";
		caption.textContent = "Close menu";
	} else if ((serviceContainer.style.display = "block")) {
		serviceContainer.style.display = "none";
		caption.textContent = "See More";
	}
};

const closeService = () => {
	visibilty();
};

const cancel = () => {
	serviceInput.value = "";
};

toggleSwitch.addEventListener("mouseenter", () => {
	service_caption.style.display = "block";
});

toggleSwitch.addEventListener("mouseleave", () => {
	service_caption.style.display = "none";
});

const setSavedTheme = () => {
	const savedTheme = localStorage.getItem("theme");
	console.log(savedTheme);
	if (savedTheme === "light") {
		serviceContainer.classList.add("light");
		serviceInput.className = "inputFluid";
		service_component_item.className = "serviceComponentItem";
		serviceComponentItem();
		caption.className = "seeMoreCaption";
		navbarContainerEl.classList.add("navbarContainer");
		formSelect.classList.add("formSelect");
		searchIcon.classList.add("searchIcon");
	} else {
		serviceContainer.classList.remove("light");
		serviceInput.className = "serviceInput";
		serviceComponentItem();
		caption.className = "see_more_caption";
		navbarContainerEl.classList.remove("navbarContainer");
		formSelect.classList.remove("formSelect");
		searchIcon.classList.remove("searchIcon");
	}
};

function toggleOn() {
	serviceContainer.classList.toggle("light-mode");

	// Save the current theme to localStorage
	if (serviceContainer.classList.contains("light-mode")) {
		localStorage.setItem("theme", "light");
		toggle_on.className = "toggle-off";
		service_caption.textContent = "Light mode ";
	} else {
		localStorage.setItem("theme", "dark");
		toggle_on.className = "toggle-on";
		service_caption.textContent = "Dark mode";
	}
	setSavedTheme();
}

const serviceComponentItem = () => {
	service_component_item.forEach((item) => {
		if (item.className === "service_component_item") {
			item.className = "serviceComponentItem";
		} else {
			item.className = "service_component_item";
		}
	});
};

const logIn = () => {
	signIn_container.classList.toggle("display");
	if (signIn_container.classList.contains("display")) {
		signIn_container.style.display = "block";
	} else {
		signIn_container.style.display = "none";
		signUp_container.style.display = "none";
		 ResetPassword.style.display = "none";
	}
};

const shuwPasswordL = () => {
	signIn_show_password.classList.toggle("display");
	if (signIn_show_password.classList.contains("display")) {
		showPasswordToggleSignIn.className = "fa fa-eye-slash";
		form_section_passwordSignIn.type = "text";
	} else {
		showPasswordToggleSignIn.className = "fa fa-eye";
		form_section_passwordSignIn.type = "password";
	}
};

const showPasswordS = () => {
	signUp_show_password.classList.toggle("position");
	if (signUp_show_password.classList.contains("position")) {
		showPasswordToggSignUp.className = "fa fa-eye-slash";
		console.log("open")
		form_section_passwordSignUp.type = "text";
	} else {
		console.log("close")
		showPasswordToggSignUp.className = "fa fa-eye";
		form_section_passwordSignUp.type = "password";
	}
};

signIn.addEventListener("click", () => {
	signUp_container.style.display = "block";
	signIn_container.style.display = "none"
})

signUp.addEventListener("click", () => {
	signUp_container.style.display = "none";
	signIn_container.style.display = "block"
})

forget_password.addEventListener("click", () => {
  ResetPassword.style.display = "block";
	signIn_container.style.display = "none"
})

RetunBackTo.addEventListener("click", () => {
	 ResetPassword.style.display = "none";
	signIn_container.style.display = "block"
})


const mainContainers = () => {
  signIn_container.classList.toggle("display");
	if (signIn_container.classList.contains("display")) {
		logIn();
	} else {
		signIn_container.style.display = "none";
		signUp_container.style.display = "none";
		 ResetPassword.style.display = "none";
	}
}