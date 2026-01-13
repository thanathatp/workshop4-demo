import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import Map from '@arcgis/core/Map.js';
import MapView from '@arcgis/core/views/MapView.js';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer.js';
import Graphic from '@arcgis/core/Graphic.js';
import PictureMarkerSymbol from '@arcgis/core/symbols/PictureMarkerSymbol.js';
import VectorTileLayer from '@arcgis/core/layers/VectorTileLayer.js';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer.js';
import CSVLayer from '@arcgis/core/layers/CSVLayer.js';

import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-demo-gis-page',
  imports: [CommonModule, AccordionModule, ButtonModule],
  templateUrl: './demo-gis-page.html',
  styleUrl: './demo-gis-page.css',
})
export class DemoGisPage implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('mapViewNode', { static: false }) private mapViewEl!: ElementRef;
  map: Map | null = null;
  mapView: MapView | null = null;
  demoGraphicsLayer = new GraphicsLayer();
  demoVectorTileLayer = new VectorTileLayer({
    url: 'https://tiles.arcgis.com/tiles/jSaRWj2TDlcN1zOC/arcgis/rest/services/Thailand_Transportation/VectorTileServer',
  });
  demoFeatureLayer = new FeatureLayer({
    url: 'https://services-ap1.arcgis.com/iA7fZQOnjY9D67Zx/ArcGIS/rest/services/OSM_AS_POIs/FeatureServer/0',
    outFields: ['*'],
    popupTemplate: {
      title: '{name}',
      content: '<b>Type:</b> {amenity} <br><b>Place:</b> {place} <br>',
    },
  });
  demoCSVLayer = new CSVLayer({
    url: 'https://raw.githubusercontent.com/jeffprosise/Machine-Learning/refs/heads/master/Data/taxi-fares.csv',
    delimiter: ',',
    latitudeField: 'pickup_latitude',
    longitudeField: 'pickup_longitude',
    popupTemplate: {
      title: 'Taxi Ride',
      content:
        '<b>Fare:</b> {fare_amount} <br><b>Passengers:</b> {passenger_count} <br><b>Pickup:</b> {pickup_datetime} <br>',
    },
    renderer: {
      type: 'simple',
      symbol: {
        type: 'simple-marker',
        color: 'orange',
        size: 6,
        outline: {
          width: 0.5,
          color: 'gray',
        },
      },
    }
  });
  defaultRenderer:any = this.demoCSVLayer.renderer;

  symbol: PictureMarkerSymbol = new PictureMarkerSymbol({
    url: 'https://static.arcgis.com/images/Symbols/Shapes/BlackStarLargeB.png',
    width: '64px',
    height: '64px',
  });
  provinceFeatureLayer = new FeatureLayer({
    url: 'https://services1.arcgis.com/jSaRWj2TDlcN1zOC/ArcGIS/rest/services/Thailand_Province_Boundaries_view/FeatureServer/1',
    outFields: ['*'],
  });

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initializeMap();
  }

  async initializeMap(): Promise<any> {
    const container = this.mapViewEl.nativeElement;

    this.map = new Map({
      basemap: 'streets-vector',
    });

    this.mapView = new MapView({
      container,
      map: this.map,
      center: [100.5433989, 13.7029924], // longitude, latitude
      zoom: 20,
    });

    this.map.add(this.demoGraphicsLayer);

    this.mapView.when(() => {});

    return this.mapView.when();
  }

  addCSVLayer() {
    if (!this.map) return;

    if (!this.map.layers.includes(this.demoCSVLayer)) {
      this.map.add(this.demoCSVLayer);
    } else {
      this.demoCSVLayer.visible = true;
    }

    // Zoom to specific location
    this.mapView?.goTo({
      center: [-73.98551664518287, 40.75798223352859],
      zoom: 10,
    });
  }

  hideCSVLayer() {
    if (!this.map) return;

    if (this.map.layers.includes(this.demoCSVLayer)) {
      this.demoCSVLayer.visible = false;
    }
  }

  analysisCSVLayer() {
    if (!this.map) return;

    const heatmapRenderer: any = {
      type: 'heatmap',
      colorStops: [
        { ratio: 0, color: 'rgba(255, 255, 255, 0)' },
        { ratio: 0.2, color: 'rgba(255, 255, 255, 1)' },
        { ratio: 0.5, color: 'rgba(255, 140, 0, 1)' },
        { ratio: 0.8, color: 'rgba(255, 140, 0, 1)' },
        { ratio: 1, color: 'rgba(255, 0, 0, 1)' },
      ],
      minDensity: 0,
      maxDensity: 1,
      radius: 10,
    };

    if (this.map.layers.includes(this.demoCSVLayer)) {
      this.demoCSVLayer.renderer = heatmapRenderer;
    }

    // Zoom to specific location
    this.mapView?.goTo({
      center: [-73.98551664518287, 40.75798223352859],
      zoom: 10,
    });
  }

  resetCSVLayer() {
    if (!this.map) return;

    if (this.map.layers.includes(this.demoCSVLayer)) {
      this.demoCSVLayer.renderer = this.defaultRenderer;
    }
  }

  zoomFeatureLayer() {
    if (!this.map) return;
    this.provinceFeatureLayer
      .queryFeatures({
        where: "NAME1='กรุงเทพมหานคร'", // SQL Statement
        returnGeometry: true,
        outFields: ['*'],
        num: 1,
      })
      .then((result) => {
        console.log('result', result);
        if (result.features.length > 0) {
          const feature = result.features[0];
          this.demoGraphicsLayer.removeAll();

          // 🔹 สร้าง symbol สำหรับขอบเขตจังหวัด
          const boundarySymbol: any = {
            type: 'simple-fill',
            color: [0, 0, 0, 0], // โปร่งใส
            outline: {
              color: [0, 150, 255], // ฟ้า
              width: 3,
            },
          };

          // 🔹 สร้าง graphic
          const boundaryGraphic = new Graphic({
            geometry: feature.geometry,
            symbol: boundarySymbol,
          });

          // 🔹 วาดขอบเขตจังหวัดลง graphic layer
          this.demoGraphicsLayer.add(boundaryGraphic);

          // 🔹 zoom ไปที่ polygon
          this.mapView?.goTo(
            {
              target: feature.geometry,
              padding: 40,
            },
            {
              duration: 1200,
              easing: 'ease-in-out',
            }
          );
        }
      });
  }

  addFeatureLayer() {
    if (!this.map) return;

    if (!this.map.layers.includes(this.demoFeatureLayer)) {
      this.map.add(this.demoFeatureLayer);
    } else {
      this.demoFeatureLayer.visible = true;
    }
  }

  hideFeatureLayer() {
    if (!this.map) return;

    if (this.map.layers.includes(this.demoFeatureLayer)) {
      this.demoFeatureLayer.visible = false;
    }
  }

  addVectorTile() {
    if (!this.map) return;

    if (!this.map.layers.includes(this.demoVectorTileLayer)) {
      this.map.add(this.demoVectorTileLayer);
    } else {
      this.demoVectorTileLayer.visible = true;
    }
  }

  hideVectorTile() {
    if (!this.map) return;

    if (this.map.layers.includes(this.demoVectorTileLayer)) {
      this.demoVectorTileLayer.visible = false;
    }
  }

  addGraphics() {
    // zoom to specific location
    this.mapView?.goTo({
      center: [-118.805, 34.02],
      zoom: 13,
    });
    // clear all old graphics
    this.demoGraphicsLayer.removeAll();

    // Demo Add Point Graphic to GraphicLayer
    const point: any = {
      //Create a point
      type: 'point',
      longitude: -118.80657463861,
      latitude: 34.0005930608889,
    };
    const simpleMarkerSymbol: any = {
      type: 'simple-marker',
      color: [226, 119, 40], // Orange
      outline: {
        color: [255, 255, 255], // White
        width: 1,
      },
    };

    const pointGraphic = new Graphic({ geometry: point, symbol: simpleMarkerSymbol });
    this.demoGraphicsLayer.add(pointGraphic);

    // ---------------------------------------------------------------------------
    // Demo Add Polyline Graphic to GraphicLayer
    const polyline: any = {
      type: 'polyline',
      paths: [
        [-118.821527826096, 34.0139576938577], //Longitude, latitude
        [-118.814893761649, 34.0080602407843], //Longitude, latitude
        [-118.808878330345, 34.0016642996246], //Longitude, latitude
      ],
    };
    const simpleLineSymbol: any = {
      type: 'simple-line',
      color: [226, 119, 40], // Orange
      width: 2,
    };

    const polylineGraphic = new Graphic({ geometry: polyline, symbol: simpleLineSymbol });
    this.demoGraphicsLayer.add(polylineGraphic);

    // ----------------------------------------------------------------------
    // Demo Add Polygon Graphic to GraphicLayer
    const polygon: any = {
      type: 'polygon',
      rings: [
        [-118.818984489994, 34.0137559967283], //Longitude, latitude
        [-118.806796597377, 34.0215816298725], //Longitude, latitude
        [-118.791432890735, 34.0163883241613], //Longitude, latitude
        [-118.79596686535, 34.008564864635], //Longitude, latitude
        [-118.808558110679, 34.0035027131376], //Longitude, latitude
      ],
    };

    const simpleFillSymbol: any = {
      type: 'simple-fill',
      color: [227, 139, 79, 0.8], // Orange, opacity 80%
      outline: { color: [255, 255, 255], width: 1 },
    };

    const attributes = { Name: 'Graphic', Description: 'I am a polygon' };
    const popupTemplate = { title: '{Name}', content: '{Description}' };

    const polygonGraphic = new Graphic({
      geometry: polygon,
      symbol: simpleFillSymbol,
      attributes: attributes,
      popupTemplate: popupTemplate,
    });
    this.demoGraphicsLayer.add(polygonGraphic);
  }

  clearGraphicLayer() {
    this.demoGraphicsLayer.removeAll();
  }

  addGraphicWithPictureMarkerSymbol() {
    // zoom to specific location
    this.mapView?.goTo({
      center: [100.49509983359158, 13.679828211633454],
      zoom: 13,
    });
    // clear all old graphics
    this.demoGraphicsLayer.removeAll();

    // Demo Add Point Graphic to GraphicLayer
    const point: any = {
      //Create a point
      type: 'point',
      longitude: 100.49509983359158,
      latitude: 13.679828211633454,
    };
    const pictureMarkerSymbol: any = {
      type: 'picture-marker', // autocasts as new PictureMarkerSymbol()
      url: 'https://cdn-icons-png.flaticon.com/512/8728/8728906.png',
      width: '64px',
      height: '64px',
    };

    const attributes = {
      Name: 'หอมเนื้อ By Chamai',
      Description:
        '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvyng-8wwAsFHIBzIbJGqpgWCUWOtAEDW4Cg&s"/>\n<b>หอมเนื้อ By Chamai</b>\n<p>96, 3 ถนนสุขสวัสดิ์ แขวงบางปะกอก เขตราษฎร์บูรณะ กรุงเทพมหานคร 10140</p>',
    };
    const popupTemplate = { title: '{Name}', content: '{Description}' };

    const pointGraphic = new Graphic({
      geometry: point,
      symbol: pictureMarkerSymbol,
      attributes: attributes,
      popupTemplate: popupTemplate,
    });
    this.demoGraphicsLayer.add(pointGraphic);
  }

  ngOnDestroy(): void {
    if (this.mapView) {
      this.mapView.destroy();
    }
  }
}
