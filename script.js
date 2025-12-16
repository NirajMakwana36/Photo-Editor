let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
  },
  blur: {
    value: 0,
    min: 0,
    max: 100,
  },
  contrast: {
    value: 100,   // ✅ FIX
    min: 0,
    max: 200,
  },
  saturate: {
    value: 100,   // ✅ FIX
    min: 0,
    max: 200,
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
  },
};

const filtersContainer = document.querySelector(".filters");

const createFilters = (name, min, max, value) => {
  let filter = document.createElement("div");
  let h2 = document.createElement("h2");
  filter.classList.add("filter");
  let input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;
  h2.innerText = name;
  filter.appendChild(h2);
  filter.appendChild(input);
  filtersContainer.appendChild(filter);

  input.addEventListener("input", (e) => {
    filters[name].value = input.value;
    applyFilter();
  });
};

Object.keys(filters).forEach((filtername) => {
  createFilters(
    filtername,
    filters[filtername].min,
    filters[filtername].max,
    filters[filtername].value
  );
});

let imgInput = document.querySelector("#input-file");
let canvaImg = document.querySelector("#canvaImg");
let ctx = canvaImg.getContext("2d");
let image = null;
const insideCanvas = document.querySelector(".inside-canvas");
imgInput.addEventListener("change", (e) => {
  insideCanvas.style.display = "none";
  canvaImg.style.display = "block";
  let file = e.target.files[0];
  const img = new Image();
  img.src = URL.createObjectURL(file);
  img.onload = () => {
    image = img;
    canvaImg.width = img.width;
    canvaImg.height = img.height;
    ctx.drawImage(img, 0, 0);
  };
});

const applyFilter = () => {
  if (!image) return;  

  ctx.clearRect(0, 0, canvaImg.width, canvaImg.height);
  ctx.filter = `
    blur(${filters.blur.value}px)
    brightness(${filters.brightness.value}%)
    contrast(${filters.contrast.value}%)
    saturate(${filters.saturate.value}%)
    grayscale(${filters.grayscale.value}%)
    sepia(${filters.sepia.value}%)
    opacity(${filters.opacity.value}%)
  `;
  ctx.drawImage(image, 0, 0);
};

const resetBtn = document.querySelector(".reset-btn");

resetBtn.addEventListener("click", () => {
filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
  },
  blur: {
    value: 0,
    min: 0,
    max: 100,
  },
  contrast: {
    value: 100,   
    min: 0,
    max: 200,
  },
  saturate: {
    value: 100,   
    min: 0,
    max: 200,
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
  },
};
Object.keys(filters).forEach((filtername) => {
  document.querySelector(`#${filtername}`).value = filters[filtername].value;
});
applyFilter();
})

const downloadBtn = document.querySelector(".download-btn");

downloadBtn.addEventListener("click", () => {
    let link = document.createElement("a");
    link.download = "edited-image";
    link.href = canvaImg.toDataURL();
    link.click();
})

const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturate: 100,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
  },

  cool: {
    brightness: 105,
    contrast: 110,
    saturate: 120,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
  },

  warm: {
    brightness: 108,
    contrast: 105,
    saturate: 115,
    blur: 0,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
  },

  vintage: {
    brightness: 95,
    contrast: 90,
    saturate: 85,
    blur: 0,
    grayscale: 0,
    sepia: 30,
    opacity: 100,
  },

  moody: {
    brightness: 90,
    contrast: 125,
    saturate: 90,
    blur: 0,
    grayscale: 10,
    sepia: 0,
    opacity: 100,
  },

  dramatic: {
    brightness: 95,
    contrast: 140,
    saturate: 120,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
  },

  faded: {
    brightness: 105,
    contrast: 80,
    saturate: 85,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
  },

  blackWhite: {
    brightness: 100,
    contrast: 120,
    saturate: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
  },

  sepiaTone: {
    brightness: 100,
    contrast: 100,
    saturate: 100,
    blur: 0,
    grayscale: 0,
    sepia: 100,
    opacity: 100,
  },

  soft: {
    brightness: 110,
    contrast: 90,
    saturate: 105,
    blur: 1,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
  },
};

const presetsContainer = document.querySelector(".presets");

const createPresets = (name, presetFilters) => {
  let preset = document.createElement("div");
  preset.classList.add("preset");
  let h2 = document.createElement("h2");
  h2.innerText = name;
  preset.appendChild(h2);
  presetsContainer.appendChild(preset);
  preset.addEventListener("click", () => {
    Object.keys(presetFilters).forEach((filtername) => {
      filters[filtername].value = presetFilters[filtername];
      document.querySelector(`#${filtername}`).value = presetFilters[filtername];
    });
    applyFilter();
  });
};

Object.keys(presets).forEach((presetname) => {
  createPresets(presetname, presets[presetname]);
});

let themeSelect = document.querySelector("#theme-select");

themeSelect.addEventListener("change", (e) => {
    let selectedTheme = e.target.value;
    if(selectedTheme == "dark") {
        document.body.classList.remove("light");
    } else if (selectedTheme == "light") {
        document.body.classList.add("light");
    }
})