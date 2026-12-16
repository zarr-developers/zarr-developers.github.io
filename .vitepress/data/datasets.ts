// .vitepress/data/datasets.ts
//
// Cross-domain balance required. Current per-domain counts:
//   bio       : 2 (IDR, NEMAR)
//   geo       : 7 (CMIP6, Earthmover Marketplace, MUR SST, NASA POWER, NWM, Planetary Computer, WSF)
//   ml-hpc    : 0
//   genomics  : 0
//   other     : 1 (webKnossos)
// Adding bio / genomics datasets is a priority for the next content PR.

import type { Dataset } from './types'

export const datasets: Dataset[] = [
  {
    name: 'CMIP6',
    href: 'https://console.cloud.google.com/marketplace/details/noaa-public/cmip6',
    blurb: 'Coupled Model Intercomparison Project Phase 6 climate model output.',
    hosting: 'Google Cloud',
    size: '1 PB',
    domain: 'geo',
  },
  {
    name: 'Earthmover Marketplace',
    href: 'https://app.earthmover.io/marketplace',
    blurb: 'Curated catalog of analysis-ready, versioned Zarr datasets via Icechunk.',
    hosting: 'Earthmover',
    size: '~2 PB',
    domain: 'geo',
  },
  {
    name: 'Image Data Resource (IDR)',
    href: 'https://idr.github.io/ome-ngff-samples/',
    blurb: 'Bio-image samples in OME-Zarr from EBI/IDR.',
    hosting: 'EBI',
    size: '3 TB',
    domain: 'bio',
  },
  {
    name: 'Microsoft Planetary Computer',
    href: 'https://planetarycomputer.microsoft.com/catalog?filter=zarr',
    blurb: 'Cloud-native catalog of geospatial Zarr datasets.',
    hosting: 'Microsoft Azure',
    domain: 'geo',
  },
  {
    name: 'MUR Sea Surface Temperature',
    href: 'https://registry.opendata.aws/mur',
    blurb: 'Multi-scale Ultra-high Resolution sea-surface temperature.',
    hosting: 'AWS Open Data',
    size: '54 TB',
    domain: 'geo',
  },
  {
    name: 'NASA POWER',
    href: 'https://registry.opendata.aws/nasa-power/',
    blurb: 'Solar and meteorological data for renewable-energy and agricultural applications.',
    hosting: 'AWS Open Data',
    domain: 'geo',
  },
  {
    name: 'National Water Model',
    href: 'https://discourse.pangeo.io/t/the-national-water-model-reanalysis-zarr-dataset-on-aws/1449',
    blurb: 'NOAA National Water Model reanalysis.',
    hosting: 'AWS',
    size: '5 TB',
    domain: 'geo',
  },
  {
    name: 'NEMAR',
    href: 'https://nemar.org/',
    blurb: 'Public archive of human electromagnetic data (EEG, MEG, iEEG, EMG) from 777 datasets. Every dataset is actively converted to Zarr and served through a Zarr API.',
    hosting: 'NEMAR',
    size: '~66 TB',
    domain: 'bio',
  },
  {
    name: 'webKnossos',
    href: 'https://zarr.webknossos.org/',
    blurb: 'Connectomics datasets exposed as Zarr.',
    hosting: 'scalableminds GmbH',
    size: '70 TB',
    domain: 'other',
  },
  {
    name: 'World Settlement Footprint (WSF)',
    href: 'https://source.coop/mindearth/wsf',
    blurb: 'Global 10 m GeoZarr of built-up areas, recording when settlements appeared, with biannual updates since 2016. Population data to follow.',
    hosting: 'Source Cooperative',
    size: '11 GB',
    domain: 'geo',
  },
]
