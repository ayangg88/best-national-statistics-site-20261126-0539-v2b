const YEARS = [2019,2020,2021,2022,2023,2024];
const SERIES = {
 population: {label:'Population',unit:'m',values:[268.1,270.2,272.5,275.8,278.7,281.6],source:'BPS'},
 growth: {label:'GDP growth',unit:'%',values:[5.02,-2.07,3.70,5.31,5.05,5.03],source:'BPS'},
 inflation: {label:'Inflation',unit:'%',values:[2.72,1.68,1.87,5.51,2.61,1.57],source:'BPS, December year-on-year'},
 unemployment: {label:'Unemployment',unit:'%',values:[5.28,7.07,6.49,5.86,5.32,4.91],source:'BPS Sakernas, August'},
 poverty: {label:'Poverty',unit:'%',values:[9.22,9.78,10.14,9.57,9.36,9.03],source:'BPS, Susenas March'},
 gdp: {label:'Nominal GDP',unit:'tn',values:[1.12,1.06,1.19,1.32,1.37,1.40],source:'World Bank WDI'},
 capita: {label:'GDP per capita',unit:'',values:[4175,3912,4364,4784,4919,4960],source:'World Bank WDI'},
 hdi: {label:'Human Development Index',unit:'',values:[71.92,71.94,72.29,72.91,74.39,75.02],source:'BPS, IPM'}
};
const PROVINCES = [
 ['Aceh',5.55,14.6,73.8,'Sumatra'],['North Sumatra',15.6,8.2,73.0,'Sumatra'],['West Sumatra',6,5.6,74.3,'Sumatra'],['Riau',6.9,6.7,74,'Sumatra'],['Jambi',3.7,7.3,72.8,'Sumatra'],['South Sumatra',8.9,11.8,71.7,'Sumatra'],['Bengkulu',2.1,14.3,72.3,'Sumatra'],['Lampung',9.4,11.8,70.7,'Sumatra'],['Bangka Belitung',1.5,4.4,72.4,'Sumatra'],['Riau Islands',2.2,5.9,78,'Sumatra'],
 ['Jakarta',10.6,4.3,82,'Java'],['West Java',49.9,7.5,74.9,'Java'],['Central Java',37.9,10.5,73.4,'Java'],['Yogyakarta',3.9,10.9,80.1,'Java'],['East Java',41.8,10.4,73.5,'Java'],['Banten',12.4,5.1,76.4,'Java'],
 ['Bali',4.4,4,77,'Bali & Nusa Tenggara'],['West Nusa Tenggara',5.6,12.2,70.2,'Bali & Nusa Tenggara'],['East Nusa Tenggara',5.7,19.1,66.3,'Bali & Nusa Tenggara'],
 ['West Kalimantan',5.8,6.6,70,'Kalimantan'],['Central Kalimantan',2.8,5.1,72.8,'Kalimantan'],['South Kalimantan',4.3,4.2,72.4,'Kalimantan'],['East Kalimantan',3.9,6.1,78.5,'Kalimantan'],['North Kalimantan',.73,6.6,73.3,'Kalimantan'],
 ['North Sulawesi',2.7,7.5,74.9,'Sulawesi'],['Central Sulawesi',3.1,12.1,71.3,'Sulawesi'],['South Sulawesi',9.5,8.5,73.5,'Sulawesi'],['Southeast Sulawesi',2.8,11,71.9,'Sulawesi'],['Gorontalo',1.25,14.7,69.2,'Sulawesi'],['West Sulawesi',1.6,11.6,69.3,'Sulawesi'],
 ['Maluku',2,16.3,71.2,'Maluku'],['North Maluku',1.4,6,70.4,'Maluku'],['West Papua',1.2,21.5,64.9,'Papua'],['Southwest Papua',.62,21,65.5,'Papua'],['Papua',1.1,26,61.4,'Papua'],['South Papua',.53,22.5,64,'Papua'],['Central Papua',1.4,29,60.5,'Papua'],['Highland Papua',1.5,34,59.5,'Papua']
].map(([name,population,poverty,hdi,island])=>({name,population,poverty,hdi,island}));
const ISLANDS = ['Java','Sumatra','Kalimantan','Sulawesi','Bali & Nusa Tenggara','Maluku','Papua'];
const ISLAND_POVERTY = [9.7,10.9,5.6,11.3,12.9,12.6,26.4];
