var wms_layers = [];

var format_SriLankaDistricts_0 = new ol.format.GeoJSON();
var features_SriLankaDistricts_0 = format_SriLankaDistricts_0.readFeatures(json_SriLankaDistricts_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SriLankaDistricts_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SriLankaDistricts_0.addFeatures(features_SriLankaDistricts_0);
var lyr_SriLankaDistricts_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SriLankaDistricts_0, 
                style: style_SriLankaDistricts_0,
                popuplayertitle: 'Sri Lanka Districts',
                interactive: false,
                title: '<img src="styles/legend/SriLankaDistricts_0.png" /> Sri Lanka Districts'
            });
var format_SriLankaRoads_1 = new ol.format.GeoJSON();
var features_SriLankaRoads_1 = format_SriLankaRoads_1.readFeatures(json_SriLankaRoads_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SriLankaRoads_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SriLankaRoads_1.addFeatures(features_SriLankaRoads_1);
var lyr_SriLankaRoads_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SriLankaRoads_1, 
                style: style_SriLankaRoads_1,
                popuplayertitle: 'Sri Lanka Roads',
                interactive: false,
                title: '<img src="styles/legend/SriLankaRoads_1.png" /> Sri Lanka Roads'
            });
var format_SriLankaWaterways_2 = new ol.format.GeoJSON();
var features_SriLankaWaterways_2 = format_SriLankaWaterways_2.readFeatures(json_SriLankaWaterways_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SriLankaWaterways_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SriLankaWaterways_2.addFeatures(features_SriLankaWaterways_2);
var lyr_SriLankaWaterways_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SriLankaWaterways_2, 
                style: style_SriLankaWaterways_2,
                popuplayertitle: 'Sri Lanka Waterways',
                interactive: false,
                title: '<img src="styles/legend/SriLankaWaterways_2.png" /> Sri Lanka Waterways'
            });
var format_WilpattuImages_3 = new ol.format.GeoJSON();
var features_WilpattuImages_3 = format_WilpattuImages_3.readFeatures(json_WilpattuImages_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilpattuImages_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilpattuImages_3.addFeatures(features_WilpattuImages_3);
cluster_WilpattuImages_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_WilpattuImages_3
});
var lyr_WilpattuImages_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_WilpattuImages_3, 
                style: style_WilpattuImages_3,
                popuplayertitle: 'Wilpattu Images',
                interactive: true,
                title: '<img src="styles/legend/WilpattuImages_3.png" /> Wilpattu Images'
            });

lyr_SriLankaDistricts_0.setVisible(true);lyr_SriLankaRoads_1.setVisible(true);lyr_SriLankaWaterways_2.setVisible(true);lyr_WilpattuImages_3.setVisible(true);
var layersList = [lyr_SriLankaDistricts_0,lyr_SriLankaRoads_1,lyr_SriLankaWaterways_2,lyr_WilpattuImages_3];
lyr_SriLankaDistricts_0.set('fieldAliases', {'shapeName': 'shapeName', 'shapeISO': 'shapeISO', 'shapeID': 'shapeID', 'shapeGroup': 'shapeGroup', 'shapeType': 'shapeType', });
lyr_SriLankaRoads_1.set('fieldAliases', {'name': 'name', 'name_en': 'name_en', 'highway': 'highway', 'surface': 'surface', 'smoothness': 'smoothness', 'width': 'width', 'lanes': 'lanes', 'oneway': 'oneway', 'bridge': 'bridge', 'layer': 'layer', 'source': 'source', 'name_si': 'name_si', 'name_ta': 'name_ta', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_SriLankaWaterways_2.set('fieldAliases', {'name': 'name', 'name_en': 'name_en', 'waterway': 'waterway', 'covered': 'covered', 'width': 'width', 'depth': 'depth', 'layer': 'layer', 'blockage': 'blockage', 'tunnel': 'tunnel', 'natural': 'natural', 'water': 'water', 'source': 'source', 'name_si': 'name_si', 'name_ta': 'name_ta', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_WilpattuImages_3.set('fieldAliases', {'fid': 'fid', 'photo': 'photo', 'filename': 'filename', 'directory': 'directory', 'altitude': 'altitude', 'direction': 'direction', 'rotation': 'rotation', 'longitude': 'longitude', 'latitude': 'latitude', 'timestamp': 'Date Time', 'Descriptiom': 'Description', });
lyr_SriLankaDistricts_0.set('fieldImages', {'shapeName': 'TextEdit', 'shapeISO': 'TextEdit', 'shapeID': 'TextEdit', 'shapeGroup': 'TextEdit', 'shapeType': 'TextEdit', });
lyr_SriLankaRoads_1.set('fieldImages', {'name': 'TextEdit', 'name_en': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', 'width': 'TextEdit', 'lanes': 'TextEdit', 'oneway': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'source': 'TextEdit', 'name_si': 'TextEdit', 'name_ta': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', });
lyr_SriLankaWaterways_2.set('fieldImages', {'name': 'TextEdit', 'name_en': 'TextEdit', 'waterway': 'TextEdit', 'covered': 'TextEdit', 'width': 'TextEdit', 'depth': 'TextEdit', 'layer': 'TextEdit', 'blockage': 'TextEdit', 'tunnel': 'TextEdit', 'natural': 'TextEdit', 'water': 'TextEdit', 'source': 'TextEdit', 'name_si': 'TextEdit', 'name_ta': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', });
lyr_WilpattuImages_3.set('fieldImages', {'fid': 'Hidden', 'photo': 'ExternalResource', 'filename': 'TextEdit', 'directory': 'ExternalResource', 'altitude': 'Hidden', 'direction': 'TextEdit', 'rotation': 'Hidden', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'timestamp': 'DateTime', 'Descriptiom': 'TextEdit', });
lyr_SriLankaDistricts_0.set('fieldLabels', {'shapeName': 'no label', 'shapeISO': 'no label', 'shapeID': 'no label', 'shapeGroup': 'no label', 'shapeType': 'no label', });
lyr_SriLankaRoads_1.set('fieldLabels', {'name': 'no label', 'name_en': 'no label', 'highway': 'no label', 'surface': 'no label', 'smoothness': 'no label', 'width': 'no label', 'lanes': 'no label', 'oneway': 'no label', 'bridge': 'no label', 'layer': 'no label', 'source': 'no label', 'name_si': 'no label', 'name_ta': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', });
lyr_SriLankaWaterways_2.set('fieldLabels', {'name': 'no label', 'name_en': 'no label', 'waterway': 'no label', 'covered': 'no label', 'width': 'no label', 'depth': 'no label', 'layer': 'no label', 'blockage': 'no label', 'tunnel': 'no label', 'natural': 'no label', 'water': 'no label', 'source': 'no label', 'name_si': 'no label', 'name_ta': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', });
lyr_WilpattuImages_3.set('fieldLabels', {'photo': 'no label', 'filename': 'no label', 'directory': 'no label', 'direction': 'no label', 'longitude': 'no label', 'latitude': 'no label', 'timestamp': 'no label', 'Descriptiom': 'no label', });
lyr_WilpattuImages_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});