// DATA
window.onload = function () {
    console.log("loaded script_post_form.js");
    console.log(document
        .querySelector("#getUserInfo"))
    document
        .querySelector("#getUserInfo")
        .addEventListener("submit", async function (event) {
            event.preventDefault();
            console.log("button clicked");
            // console.log(this)
            let htmlForm = this;
            console.log("allo", htmlForm)
            let form = new FormData(htmlForm);
            console.log("hello", form)

            const user = Object.fromEntries(form.entries());

            try {
                let res = await fetch("/getData", {
                    method: "POST",
                    body: form,
                });
                let resJSON = await res.json();
                console.log(resJSON);

                displayProfile(user);

            } catch (err) {
                console.log(err);
            }
        });
};