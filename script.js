/* =========================================
   IMAGE COMPRESSOR - COMPLETE JAVASCRIPT
========================================= */
// dark mode
// =========================
// LIGHT / DARK MODE SWITCH
// =========================

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.checked = true;
}

themeToggle.addEventListener("change", function () {

    if (this.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }

});

/* =========================================
   ELEMENTS
========================================= */

const uploadBox = document.getElementById("uploadBox");
const fileInput = document.getElementById("fileInput");
const chooseBtn = document.getElementById("chooseBtn");

const previewSection = document.getElementById("previewSection");
const previewGrid = document.getElementById("previewGrid");
const clearBtn = document.getElementById("clearBtn");

const compressionSection =
    document.getElementById("compressionSection");

const qualitySlider =
    document.getElementById("qualitySlider");

const qualityValue =
    document.getElementById("qualityValue");

const formatSelect =
    document.getElementById("formatSelect");

const compressBtn =
    document.getElementById("compressBtn");


/* =========================================
   VARIABLES
========================================= */

let selectedFiles = [];
let compressedFiles = [];


/* =========================================
   INITIAL STATE
========================================= */

previewSection.style.display = "none";
compressionSection.style.display = "block";


/* =========================================
   CHOOSE IMAGES
========================================= */

chooseBtn.addEventListener("click", function () {

    fileInput.click();

});


/* =========================================
   FILE INPUT
========================================= */

fileInput.addEventListener("change", function (event) {

    const files =
        Array.from(event.target.files);

    addFiles(files);

    /*
       Clear input so the same image
       can be selected again later.
    */

    fileInput.value = "";

});


/* =========================================
   DRAG & DROP
========================================= */

uploadBox.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadBox.classList.add("dragover");

});


uploadBox.addEventListener("dragleave", function () {

    uploadBox.classList.remove("dragover");

});


uploadBox.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadBox.classList.remove("dragover");

    const files =
        Array.from(event.dataTransfer.files);

    addFiles(files);

});


/* =========================================
   ADD FILES
========================================= */

function addFiles(files) {

    const validFiles =
        files.filter(function (file) {

            return (
                file.type === "image/jpeg" ||
                file.type === "image/png" ||
                file.type === "image/webp"
            );

        });


    if (validFiles.length === 0) {

        alert(
            "Please select JPG, PNG or WebP images."
        );

        return;
    }


    /*
       Add new files to existing files.
    */

    selectedFiles = [
        ...selectedFiles,
        ...validFiles
    ];


    showPreviews();


    /*
       Show compression settings
       after images are selected.
    */

    compressionSection.style.display = "block";


    /*
       Scroll smoothly to settings.
    */

    setTimeout(function () {

        compressionSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 200);

}


/* =========================================
   SHOW PREVIEWS
========================================= */

function showPreviews() {

    previewGrid.innerHTML = "";


    if (selectedFiles.length === 0) {

        previewSection.style.display = "none";

        compressionSection.style.display = "none";

        return;
    }


    previewSection.style.display = "block";


    selectedFiles.forEach(function (file, index) {

        const card =
            document.createElement("div");

        card.className = "preview-card";


        /* =========================
           IMAGE
        ========================= */

        const image =
            document.createElement("img");

        image.alt = file.name;


        const reader =
            new FileReader();


        reader.onload = function (event) {

            image.src =
                event.target.result;

        };


        reader.readAsDataURL(file);


        /* =========================
           FILE INFO
        ========================= */

        const fileInfo =
            document.createElement("div");

        fileInfo.className = "file-info";


        /* File name */

        const fileName =
            document.createElement("div");

        fileName.className = "file-name";

        fileName.textContent =
            file.name;


        /* File size */

        const fileSize =
            document.createElement("div");

        fileSize.className = "file-size";

        fileSize.textContent =
            formatFileSize(file.size);


        fileInfo.appendChild(fileName);

        fileInfo.appendChild(fileSize);


        /* =========================
           REMOVE BUTTON
        ========================= */

        const removeBtn =
            document.createElement("button");

        removeBtn.className = "remove-btn";

        removeBtn.type = "button";

        removeBtn.innerHTML = "×";

        removeBtn.title =
            "Remove image";


        removeBtn.addEventListener(
            "click",
            function () {

                removeFile(index);

            }
        );


        /* =========================
           CARD
        ========================= */

        card.appendChild(image);

        card.appendChild(fileInfo);

        card.appendChild(removeBtn);


        previewGrid.appendChild(card);

    });

}


/* =========================================
   REMOVE IMAGE
========================================= */

function removeFile(index) {

    selectedFiles.splice(index, 1);

    showPreviews();

}


/* =========================================
   CLEAR ALL
========================================= */

clearBtn.addEventListener("click", function () {

    selectedFiles = [];

    compressedFiles = [];

    previewGrid.innerHTML = "";

    previewSection.style.display = "none";

    compressionSection.style.display = "none";

    fileInput.value = "";

});


/* =========================================
   FILE SIZE FORMAT
========================================= */

function formatFileSize(bytes) {

    if (bytes < 1024) {

        return bytes + " B";

    }


    if (bytes < 1024 * 1024) {

        return (
            (bytes / 1024).toFixed(1)
            + " KB"
        );

    }


    return (
        (bytes / (1024 * 1024)).toFixed(2)
        + " MB"
    );

}


/* =========================================
   QUALITY SLIDER
========================================= */

qualitySlider.addEventListener(
    "input",
    function () {

        qualityValue.textContent =
            qualitySlider.value + "%";

    }
);


/* =========================================
   COMPRESS BUTTON
========================================= */

compressBtn.addEventListener(
    "click",
    async function () {

        /*
           IMPORTANT:
           Use selectedFiles instead of
           fileInput.files because the input
           is cleared after selection.
        */

        if (selectedFiles.length === 0) {

            alert(
                "Please select at least one image first."
            );

            return;
        }


        const quality =
            Number(qualitySlider.value) / 100;


        const format =
            formatSelect.value;


        /*
           Disable button
        */

        compressBtn.disabled = true;

        compressBtn.textContent =
            "Compressing...";


        compressedFiles = [];


        try {

            /*
               Compress every selected image
            */

            for (
                let i = 0;
                i < selectedFiles.length;
                i++
            ) {

                const file =
                    selectedFiles[i];


                const result =
                    await compressImage(
                        file,
                        quality,
                        format
                    );


                compressedFiles.push(result);

            }


            /*
               Show results
            */

            showCompressedResults();


        } catch (error) {

            console.error(
                "Compression Error:",
                error
            );


            alert(
                "Something went wrong while compressing the images."
            );

        }


        /*
           Enable button
        */

        compressBtn.disabled = false;

        compressBtn.textContent =
            "Compress Images";

    }
);


/* =========================================
   COMPRESS SINGLE IMAGE
========================================= */

function compressImage(
    file,
    quality,
    format
) {

    return new Promise(function (
        resolve,
        reject
    ) {

        const reader =
            new FileReader();


        reader.onload = function (event) {

            const image =
                new Image();


            image.onload = function () {

                const canvas =
                    document.createElement(
                        "canvas"
                    );


                const context =
                    canvas.getContext(
                        "2d"
                    );


                /*
                   Keep original dimensions
                */

                canvas.width =
                    image.width;

                canvas.height =
                    image.height;


                /*
                   JPG doesn't support
                   transparent backgrounds.
                */

                if (
                    format ===
                    "image/jpeg"
                ) {

                    context.fillStyle =
                        "#ffffff";

                    context.fillRect(
                        0,
                        0,
                        canvas.width,
                        canvas.height
                    );

                }


                /*
                   Draw image
                */

                context.drawImage(
                    image,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                /*
                   PNG doesn't use
                   quality parameter.
                */

                const outputQuality =
                    format ===
                    "image/png"
                        ? undefined
                        : quality;


                canvas.toBlob(
                    function (blob) {

                        if (!blob) {

                            reject(
                                new Error(
                                    "Compression failed."
                                )
                            );

                            return;
                        }


                        resolve({

                            blob: blob,

                            originalName:
                                file.name,

                            originalSize:
                                file.size,

                            compressedSize:
                                blob.size,

                            width:
                                image.width,

                            height:
                                image.height

                        });

                    },

                    format,

                    outputQuality
                );

            };


            image.onerror =
                function () {

                    reject(
                        new Error(
                            "Unable to load image."
                        )
                    );

                };


            image.src =
                event.target.result;

        };


        reader.onerror =
            function () {

                reject(
                    new Error(
                        "Unable to read image."
                    )
                );

            };


        reader.readAsDataURL(file);

    });

}


/* =========================================
   SHOW COMPRESSED RESULTS
========================================= */

function showCompressedResults() {

    previewGrid.innerHTML = "";


    compressedFiles.forEach(
        function (result) {

            const imageURL =
                URL.createObjectURL(
                    result.blob
                );


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "preview-card compressed-card";


            /* =========================
               IMAGE
            ========================= */

            const image =
                document.createElement(
                    "img"
                );


            image.src =
                imageURL;

            image.alt =
                "Compressed image";


            /* =========================
               FILE INFO
            ========================= */

            const fileInfo =
                document.createElement(
                    "div"
                );


            fileInfo.className =
                "file-info";


            /* File name */

            const fileName =
                document.createElement(
                    "div"
                );


            fileName.className =
                "file-name";


            fileName.textContent =
                getOutputFileName(
                    result.originalName,
                    formatSelect.value
                );


            /* Original size */

            const originalSize =
                document.createElement(
                    "div"
                );


            originalSize.className =
                "file-size";


            originalSize.textContent =
                "Original: " +
                formatFileSize(
                    result.originalSize
                );


            /* Compressed size */

            const compressedSize =
                document.createElement(
                    "div"
                );


            compressedSize.className =
                "file-size";


            compressedSize.textContent =
                "Compressed: " +
                formatFileSize(
                    result.compressedSize
                );


            /* Saved percentage */

            let savedPercent = 0;


            if (result.originalSize > 0) {

                savedPercent =
                    (
                        (
                            result.originalSize -
                            result.compressedSize
                        )
                        /
                        result.originalSize
                    ) * 100;

            }


            const saved =
                document.createElement(
                    "div"
                );


            saved.className =
                "file-size";


            if (savedPercent > 0) {

                saved.textContent =
                    "Saved: " +
                    savedPercent.toFixed(1) +
                    "%";

            } else {

                saved.textContent =
                    "Size increased slightly";

            }


            /* =========================
               DOWNLOAD BUTTON
            ========================= */

            const downloadBtn =
                document.createElement(
                    "a"
                );


            downloadBtn.className =
                "download-btn";


            downloadBtn.href =
                imageURL;


            downloadBtn.download =
                getOutputFileName(
                    result.originalName,
                    formatSelect.value
                );


            downloadBtn.textContent =
                "Download";


            /* =========================
               APPEND INFO
            ========================= */

            fileInfo.appendChild(
                fileName
            );

            fileInfo.appendChild(
                originalSize
            );

            fileInfo.appendChild(
                compressedSize
            );

            fileInfo.appendChild(
                saved
            );

            fileInfo.appendChild(
                downloadBtn
            );


            /* =========================
               CARD
            ========================= */

            card.appendChild(image);

            card.appendChild(fileInfo);


            previewGrid.appendChild(card);

        }
    );


    /*
       Scroll back to results
    */

    previewSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================
   OUTPUT FILE NAME
========================================= */

function getOutputFileName(
    originalName,
    format
) {

    /*
       Remove old extension
    */

    const name =
        originalName.replace(
            /\.[^/.]+$/,
            ""
        );


    let extension = "jpg";


    if (
        format ===
        "image/webp"
    ) {

        extension = "webp";

    }


    if (
        format ===
        "image/png"
    ) {

        extension = "png";

    }


    return (
        name +
        "-compressed." +
        extension
    );

}
