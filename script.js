function normalizeUnits(manifest) {
  const copyManifest = { ...manifest}
  if (copyManifest.unit === "lb") {
    copyManifest.weight = copyManifest.weight * 0.45;
    copyManifest.unit = "kg";
    return copyManifest;
  } else {
    return copyManifest;
  };
};

function validateManifest(manifest) {
  const errors = {};

  if (manifest.containerId === undefined) {
    errors.containerId = "Missing";
  } else if (typeof manifest.containerId !== "number" ||!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {
    errors.containerId = "Invalid";
  };

  if (manifest.destination === undefined) {
    errors.destination = "Missing";
  } else if (typeof manifest.destination !== "string" || manifest.destination.trim() === "") {
    errors.destination = "Invalid";
  };

  if (manifest.weight === undefined) {
    errors.weight = "Missing";
  } else if (typeof manifest.weight !== "number" || Number.isNaN(manifest.weight) || manifest.weight <= 0) {
    errors.weight = "Invalid";
  };

  if (manifest.unit === undefined) {
    errors.unit = "Missing";
  } else if (typeof manifest.unit !== "string" || (manifest.unit !== "kg" && manifest.unit !== "lb")) {
    errors.unit = "Invalid";
  };

  if (manifest.hazmat === undefined) {
    errors.hazmat = "Missing";
  } else if (typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  };

  return errors;
}

function processManifest(manifest) {
  const errors = validateManifest(manifest);

  if (Object.keys(errors).length === 0) {
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizeUnits(manifest).weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  }
}

const manifest = {
    containerId: 123,
    destination: "New York",
    weight: 100,
    unit: "lb",
    hazmat: false
}