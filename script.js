let depositChart;
let accountChart;
let loanChart;
let interestChart;

depositChart = new Chart(
document.getElementById('depositChart'),
{
type:'line',
data:{
labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
datasets:[{
label:'Deposits (₹ Lakhs)',
data:[20,25,18,30,28,35,40],
borderColor:'#2563eb',
backgroundColor:'rgba(37,99,235,0.2)',
fill:true,
tension:0.4
}]
}
}
);

accountChart = new Chart(
document.getElementById('accountChart'),
{
type:'pie',
data:{
labels:['Savings','Current','FD','Loans'],
datasets:[{
data:[50,20,15,15],
backgroundColor:[
'#2563eb',
'#22c55e',
'#f59e0b',
'#ef4444'
]
}]
}
}
);

loanChart = new Chart(
document.getElementById('loanChart'),
{
type:'bar',
data:{
labels:[
'Home Loan',
'Personal Loan',
'Vehicle Loan',
'Education Loan'
],
datasets:[{
label:'Loans',
data:[220,180,120,90],
backgroundColor:[
'#2563eb',
'#22c55e',
'#f59e0b',
'#ef4444'
]
}]
}
}
);

interestChart = new Chart(
document.getElementById('interestChart'),
{
type:'doughnut',
data:{
labels:[
'Interest Earned',
'Outstanding Loan'
],
datasets:[{
data:[72,180],
backgroundColor:[
'#22c55e',
'#ef4444'
]
}]
}
}
);

function updateData(period){

if(period==='day'){

depositChart.data.labels=['1AM','4AM','8AM','12PM','4PM','8PM'];
depositChart.data.datasets[0].data=[5,8,15,22,30,18];

accountChart.data.datasets[0].data=[55,18,12,15];

loanChart.data.datasets[0].data=[25,18,10,8];

interestChart.data.datasets[0].data=[12,30];
}

if(period==='week'){

depositChart.data.labels=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
depositChart.data.datasets[0].data=[20,25,18,30,28,35,40];

accountChart.data.datasets[0].data=[50,20,15,15];

loanChart.data.datasets[0].data=[220,180,120,90];

interestChart.data.datasets[0].data=[72,180];
}

if(period==='month'){

depositChart.data.labels=['Week1','Week2','Week3','Week4'];
depositChart.data.datasets[0].data=[120,180,160,220];

accountChart.data.datasets[0].data=[48,22,18,12];

loanChart.data.datasets[0].data=[420,350,210,180];

interestChart.data.datasets[0].data=[180,420];
}

if(period==='year'){

depositChart.data.labels=[
'Jan','Feb','Mar','Apr',
'May','Jun','Jul','Aug',
'Sep','Oct','Nov','Dec'
];

depositChart.data.datasets[0].data=[
120,150,170,160,
220,260,280,300,
295,340,360,400
];

accountChart.data.datasets[0].data=[52,18,20,10];

loanChart.data.datasets[0].data=[520,430,350,260];

interestChart.data.datasets[0].data=[720,1800];
}

depositChart.update();
accountChart.update();
loanChart.update();
interestChart.update();
}