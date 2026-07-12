const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const image = new Image();

upload.addEventListener("change", function (e) {

    const file = e.target.files[0];

        if (!file) return;

            const reader = new FileReader();

                reader.onload = function (event) {

                        image.onload = function () {

                                    canvas.width = image.width;
                                                canvas.height = image.height;

                                                            ctx.clearRect(0, 0, canvas.width, canvas.height);
                                                                        ctx.drawImage(image, 0, 0);

                                                                                };

                                                                                        image.src = event.target.result;

                                                                                            };

                                                                                                reader.readAsDataURL(file);

                                                                                                });