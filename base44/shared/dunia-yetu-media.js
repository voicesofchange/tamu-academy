/**
 * Dunia Yetu — hosted images, with their credits.
 *
 * Satellite images are authentic NASA / USGS / Copernicus observations hosted
 * with the site (public domain or free and open; credits below). Covers are
 * original Tamu Academy illustrations and are always labelled as such. See
 * dunia-yetu-sources.js for the source register and
 * docs/dunia-yetu/asset-inventory.md for every file.
 *
 * Server-side only.
 */
export const DY_IMG = '/media/dunia-yetu/imagery/';
export const DY_COVERS = '/media/dunia-yetu/covers/';
export const DY_DOWNLOADS = '/downloads/dunia-yetu/';

const EO = 'NASA Earth Observatory';
export const CREDITS = {
  lakeChad: `${EO} images by Lauren Dauphin, using Landsat data from the U.S. Geological Survey.`,
  cairo: `${EO} images by Lauren Dauphin, using Landsat data from the U.S. Geological Survey.`,
  victoria: `${EO} images by Joshua Stevens, using Landsat data from the U.S. Geological Survey and altimetry data from the Global Water Monitor.`,
  kafue: `${EO} images by Wanmei Liang, using MODIS data from NASA EOSDIS LANCE and GIBS/Worldview and VIIRS data from NASA EOSDIS LANCE, GIBS/Worldview and the Joint Polar Satellite System.`,
  horn: `${EO} image by Joshua Stevens, using CHIRPS data from the Climate Hazards Center, University of California, Santa Barbara.`,
  southern: `${EO} image using CHIRPS data from the Climate Hazards Center, University of California, Santa Barbara.`,
  beledweyne: 'NASA Earth Observatory images by Lauren Dauphin, using Landsat data from the U.S. Geological Survey.',
  electricity: `${EO} image by Lauren Dauphin, using data from Falchetta et al. (2019, 2020).`,
  gibs: 'NASA Global Imagery Browse Services (GIBS), part of NASA\u2019s Earth Science Data and Information System; accessed 2 January 2027.',
  hls: 'Harmonized Landsat and Sentinel-2 (HLS) surface reflectance, served by NASA GIBS; contains modified Copernicus Sentinel data processed by NASA.',
};

/** A lesson figure block: { figure: { src, alt, caption, width, height } }. */
export function dyFigure(file, alt, caption, width, height) {
  return { figure: { src: DY_IMG + file, alt, caption, width, height } };
}

/** A module cover illustration (original artwork, labelled). */
export function dyCover(module, alt) {
  return { figure: { src: `${DY_COVERS}${module}.jpg`, alt, caption: 'Original illustration by Tamu Academy (not satellite data).', width: 1600, height: 900 } };
}
