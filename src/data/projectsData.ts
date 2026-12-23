export interface ProjectStudy {

  id: number;

  slug: string;

  studyNumber: string;

  title: string;

  category: 'ACP' | 'WPC' | 'HPL' | 'Metal Façades' | 'Exterior Elevations';

  type: 'Residential' | 'Commercial' | 'Details';

  material: string;

  description: string;

  conceptStory: string;

  image: string;

  galleryImages: string[];

  area: string;

  locationScope: string;

  substructure: string;

  featured?: boolean;
  completed?: boolean;
  photography?: boolean;

}



export const projectFilterCategories = ['All Projects', 'Metal Façades', 'Exterior Elevations', 'Residential', 'Commercial', 'Details'];
export const projects: ProjectStudy[] = [
  {
    "id": 1,
    "slug": "silver-scalloped-arch",
    "studyNumber": "PROJECT // 01",
    "title": "Silver Scalloped Arch",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Silver Scalloped Arch: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-01.webp",
    "galleryImages": [
      "/projects/latest/attachment-01.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 11,
    "slug": "warm-corner-elevation-01",
    "studyNumber": "PROJECT // 11",
    "title": "Warm Corner Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Warm Corner Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-01.webp",
    "galleryImages": [
      "/projects/latest/drive-01.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": false,
    "photography": true
  },
  {
    "id": 2,
    "slug": "hexagonal-feature-frame",
    "studyNumber": "PROJECT // 02",
    "title": "Hexagonal Feature Frame",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Hexagonal Feature Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-02.webp",
    "galleryImages": [
      "/projects/latest/attachment-02.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 12,
    "slug": "planted-balcony-residence-02",
    "studyNumber": "PROJECT // 12",
    "title": "Planted Balcony Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Planted Balcony Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-02.webp",
    "galleryImages": [
      "/projects/latest/drive-02.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": false,
    "photography": true
  },
  {
    "id": 3,
    "slug": "warm-metallic-curved-elevation",
    "studyNumber": "PROJECT // 03",
    "title": "Warm Metallic Curved Elevation",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Warm Metallic Curved Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-03.webp",
    "galleryImages": [
      "/projects/latest/attachment-03.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 13,
    "slug": "stone-frame-residence-03",
    "studyNumber": "PROJECT // 13",
    "title": "Stone Frame Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Stone Frame Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-03.webp",
    "galleryImages": [
      "/projects/latest/drive-03.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": false,
    "photography": true
  },
  {
    "id": 4,
    "slug": "silver-shingle-frame",
    "studyNumber": "PROJECT // 04",
    "title": "Silver Shingle Frame",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Silver Shingle Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-04.webp",
    "galleryImages": [
      "/projects/latest/attachment-04.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 14,
    "slug": "sculpted-balcony-elevation-04",
    "studyNumber": "PROJECT // 14",
    "title": "Sculpted Balcony Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Sculpted Balcony Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-04.webp",
    "galleryImages": [
      "/projects/latest/drive-04.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": false,
    "photography": true
  },
  {
    "id": 5,
    "slug": "copper-geometric-envelope",
    "studyNumber": "PROJECT // 05",
    "title": "Copper Geometric Envelope",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Copper Geometric Envelope: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-05.webp",
    "galleryImages": [
      "/projects/latest/attachment-05.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 15,
    "slug": "silver-frame-residence-05",
    "studyNumber": "PROJECT // 15",
    "title": "Silver Frame Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Silver Frame Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-05.webp",
    "galleryImages": [
      "/projects/latest/drive-05.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": false,
    "photography": true
  },
  {
    "id": 6,
    "slug": "parametric-coin-screen",
    "studyNumber": "PROJECT // 06",
    "title": "Parametric Coin Screen",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Parametric Coin Screen: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-06.webp",
    "galleryImages": [
      "/projects/latest/attachment-06.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 16,
    "slug": "layered-linear-elevation-06",
    "studyNumber": "PROJECT // 16",
    "title": "Layered Linear Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Layered Linear Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-06.webp",
    "galleryImages": [
      "/projects/latest/drive-06.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 7,
    "slug": "graphite-panel-elevation",
    "studyNumber": "PROJECT // 07",
    "title": "Graphite Panel Elevation",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Graphite Panel Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-07.webp",
    "galleryImages": [
      "/projects/latest/attachment-07.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 17,
    "slug": "warm-horizontal-bands-07",
    "studyNumber": "PROJECT // 17",
    "title": "Warm Horizontal Bands",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Warm Horizontal Bands: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-07.webp",
    "galleryImages": [
      "/projects/latest/drive-07.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 8,
    "slug": "golden-folded-corner",
    "studyNumber": "PROJECT // 08",
    "title": "Golden Folded Corner",
    "category": "Metal Façades",
    "type": "Residential",
    "material": "Metal facade",
    "description": "Golden Folded Corner: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-08.webp",
    "galleryImages": [
      "/projects/latest/attachment-08.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 18,
    "slug": "elevation-in-progress-08",
    "studyNumber": "PROJECT // 18",
    "title": "Elevation in Progress",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Elevation in Progress: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-08.webp",
    "galleryImages": [
      "/projects/latest/drive-08.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 9,
    "slug": "scalloped-metal-detail",
    "studyNumber": "PROJECT // 09",
    "title": "Scalloped Metal Detail",
    "category": "Metal Façades",
    "type": "Details",
    "material": "Metal facade",
    "description": "Scalloped Metal Detail: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-09.webp",
    "galleryImages": [
      "/projects/latest/attachment-09.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": true,
    "photography": true
  },
  {
    "id": 19,
    "slug": "twin-stone-frames-09",
    "studyNumber": "PROJECT // 19",
    "title": "Twin Stone Frames",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Twin Stone Frames: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-09.webp",
    "galleryImages": [
      "/projects/latest/drive-09.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 10,
    "slug": "curved-soffit-fluted-wall",
    "studyNumber": "PROJECT // 10",
    "title": "Curved Soffit and Fluted Wall",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Curved Soffit and Fluted Wall: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/attachment-10.webp",
    "galleryImages": [
      "/projects/latest/attachment-10.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": true,
    "completed": false,
    "photography": true
  },
  {
    "id": 20,
    "slug": "vertical-stone-frame-10",
    "studyNumber": "PROJECT // 20",
    "title": "Vertical Stone Frame",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Vertical Stone Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-10.webp",
    "galleryImages": [
      "/projects/latest/drive-10.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 21,
    "slug": "terracotta-frame-residence-11",
    "studyNumber": "PROJECT // 21",
    "title": "Terracotta Frame Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Terracotta Frame Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-11.webp",
    "galleryImages": [
      "/projects/latest/drive-11.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 22,
    "slug": "curved-crown-elevation-12",
    "studyNumber": "PROJECT // 22",
    "title": "Curved Crown Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Curved Crown Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-12.webp",
    "galleryImages": [
      "/projects/latest/drive-12.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 23,
    "slug": "entrance-portal-detail-13",
    "studyNumber": "PROJECT // 23",
    "title": "Entrance Portal Detail",
    "category": "Exterior Elevations",
    "type": "Details",
    "material": "Exterior facade",
    "description": "Entrance Portal Detail: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-13.webp",
    "galleryImages": [
      "/projects/latest/drive-13.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 24,
    "slug": "angular-balcony-frame-14",
    "studyNumber": "PROJECT // 24",
    "title": "Angular Balcony Frame",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Angular Balcony Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-14.webp",
    "galleryImages": [
      "/projects/latest/drive-14.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 25,
    "slug": "brick-and-screen-elevation-15",
    "studyNumber": "PROJECT // 25",
    "title": "Brick and Screen Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Brick and Screen Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-15.webp",
    "galleryImages": [
      "/projects/latest/drive-15.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 26,
    "slug": "stone-spine-residence-16",
    "studyNumber": "PROJECT // 26",
    "title": "Stone Spine Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Stone Spine Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-16.webp",
    "galleryImages": [
      "/projects/latest/drive-16.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 27,
    "slug": "warm-portal-residence-17",
    "studyNumber": "PROJECT // 27",
    "title": "Warm Portal Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Warm Portal Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-17.webp",
    "galleryImages": [
      "/projects/latest/drive-17.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 28,
    "slug": "textured-vertical-screen-18",
    "studyNumber": "PROJECT // 28",
    "title": "Textured Vertical Screen",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Textured Vertical Screen: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-18.webp",
    "galleryImages": [
      "/projects/latest/drive-18.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 29,
    "slug": "framed-elevation-in-progress-19",
    "studyNumber": "PROJECT // 29",
    "title": "Framed Elevation in Progress",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Framed Elevation in Progress: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-19.webp",
    "galleryImages": [
      "/projects/latest/drive-19.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 30,
    "slug": "geometric-commercial-front-20",
    "studyNumber": "PROJECT // 30",
    "title": "Geometric Commercial Front",
    "category": "Exterior Elevations",
    "type": "Commercial",
    "material": "Exterior facade",
    "description": "Geometric Commercial Front: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-20.webp",
    "galleryImages": [
      "/projects/latest/drive-20.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 31,
    "slug": "white-frame-residence-21",
    "studyNumber": "PROJECT // 31",
    "title": "White Frame Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "White Frame Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-21.webp",
    "galleryImages": [
      "/projects/latest/drive-21.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 32,
    "slug": "dark-entrance-detail-22",
    "studyNumber": "PROJECT // 32",
    "title": "Dark Entrance Detail",
    "category": "Exterior Elevations",
    "type": "Details",
    "material": "Exterior facade",
    "description": "Dark Entrance Detail: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-22.webp",
    "galleryImages": [
      "/projects/latest/drive-22.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 33,
    "slug": "linear-balcony-residence-23",
    "studyNumber": "PROJECT // 33",
    "title": "Linear Balcony Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Linear Balcony Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-23.webp",
    "galleryImages": [
      "/projects/latest/drive-23.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 34,
    "slug": "tall-copper-tone-frame-24",
    "studyNumber": "PROJECT // 34",
    "title": "Tall Copper-Tone Frame",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Tall Copper-Tone Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-24.webp",
    "galleryImages": [
      "/projects/latest/drive-24.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 35,
    "slug": "side-elevation-study-25",
    "studyNumber": "PROJECT // 35",
    "title": "Side Elevation Study",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Side Elevation Study: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-25.webp",
    "galleryImages": [
      "/projects/latest/drive-25.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 36,
    "slug": "recessed-balcony-frame-26",
    "studyNumber": "PROJECT // 36",
    "title": "Recessed Balcony Frame",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Recessed Balcony Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-26.webp",
    "galleryImages": [
      "/projects/latest/drive-26.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 37,
    "slug": "rounded-balcony-residence-27",
    "studyNumber": "PROJECT // 37",
    "title": "Rounded Balcony Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Rounded Balcony Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-27.webp",
    "galleryImages": [
      "/projects/latest/drive-27.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 38,
    "slug": "stone-and-timber-tone-elevation-28",
    "studyNumber": "PROJECT // 38",
    "title": "Stone and Timber-Tone Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Stone and Timber-Tone Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-28.webp",
    "galleryImages": [
      "/projects/latest/drive-28.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 39,
    "slug": "bold-horizontal-residence-29",
    "studyNumber": "PROJECT // 39",
    "title": "Bold Horizontal Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Bold Horizontal Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-29.webp",
    "galleryImages": [
      "/projects/latest/drive-29.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 40,
    "slug": "vertical-feature-wall-30",
    "studyNumber": "PROJECT // 40",
    "title": "Vertical Feature Wall",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Vertical Feature Wall: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-30.webp",
    "galleryImages": [
      "/projects/latest/drive-30.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 41,
    "slug": "street-corner-residence-31",
    "studyNumber": "PROJECT // 41",
    "title": "Street Corner Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Street Corner Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-31.webp",
    "galleryImages": [
      "/projects/latest/drive-31.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 42,
    "slug": "terracotta-screen-residence-32",
    "studyNumber": "PROJECT // 42",
    "title": "Terracotta Screen Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Terracotta Screen Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-32.webp",
    "galleryImages": [
      "/projects/latest/drive-32.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 43,
    "slug": "balcony-rhythm-elevation-33",
    "studyNumber": "PROJECT // 43",
    "title": "Balcony Rhythm Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Balcony Rhythm Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-33.webp",
    "galleryImages": [
      "/projects/latest/drive-33.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 44,
    "slug": "floating-feature-frame-34",
    "studyNumber": "PROJECT // 44",
    "title": "Floating Feature Frame",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Floating Feature Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-34.webp",
    "galleryImages": [
      "/projects/latest/drive-34.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 45,
    "slug": "layered-stone-residence-35",
    "studyNumber": "PROJECT // 45",
    "title": "Layered Stone Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Layered Stone Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-35.webp",
    "galleryImages": [
      "/projects/latest/drive-35.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 46,
    "slug": "graphite-canopy-residence-36",
    "studyNumber": "PROJECT // 46",
    "title": "Graphite Canopy Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Graphite Canopy Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-36.webp",
    "galleryImages": [
      "/projects/latest/drive-36.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 47,
    "slug": "deep-frame-residence-37",
    "studyNumber": "PROJECT // 47",
    "title": "Deep Frame Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Deep Frame Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-37.webp",
    "galleryImages": [
      "/projects/latest/drive-37.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 48,
    "slug": "stone-portal-elevation-38",
    "studyNumber": "PROJECT // 48",
    "title": "Stone Portal Elevation",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Stone Portal Elevation: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-38.webp",
    "galleryImages": [
      "/projects/latest/drive-38.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 49,
    "slug": "warm-geometric-residence-39",
    "studyNumber": "PROJECT // 49",
    "title": "Warm Geometric Residence",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Warm Geometric Residence: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-39.webp",
    "galleryImages": [
      "/projects/latest/drive-39.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  },
  {
    "id": 50,
    "slug": "marble-tone-feature-frame-40",
    "studyNumber": "PROJECT // 50",
    "title": "Marble-Tone Feature Frame",
    "category": "Exterior Elevations",
    "type": "Residential",
    "material": "Exterior facade",
    "description": "Marble-Tone Feature Frame: architectural surfaces, proportions and facade details from the KHOMAY CLAD project gallery.",
    "conceptStory": "Explore the photographed elevation and its arrangement of frames, screens and exterior surfaces. Contact the studio to discuss a similar approach for your building.",
    "image": "/projects/latest/drive-40.webp",
    "galleryImages": [
      "/projects/latest/drive-40.webp"
    ],
    "area": "",
    "locationScope": "",
    "substructure": "",
    "featured": false,
    "completed": false,
    "photography": true
  }
];
