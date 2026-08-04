import {useEffect,useState} from "react";
import API from "../api";
import "./Analytics.css"

import {

PieChart,
Pie,
Cell,
Tooltip,
ResponsiveContainer,

BarChart,
Bar,
XAxis,
YAxis,

LineChart,
Line,
CartesianGrid

} from "recharts";



function Analytics(){


const [data,setData]=useState(null);



useEffect(()=>{


API.get("/analytics")

.then(res=>{

setData(res.data);

})


},[]);




if(!data)

return (

<div className="text-center mt-20 text-xl">

Loading analytics...

</div>

);




return(


<div className="p-8 bg-gray-100 min-h-screen">



<h1 className="text-4xl font-bold mb-8 text-gray-800">

Customer Churn Analytics Dashboard

</h1>





{/* =========================
SUMMARY CARDS
========================= */}



<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">



<div className="bg-white shadow-lg rounded-xl p-6">

<h3 className="text-gray-500">

Total Predictions

</h3>

<p className="text-3xl font-bold text-blue-600">

{data.summary.total}

</p>

</div>





<div className="bg-white shadow-lg rounded-xl p-6">

<h3 className="text-gray-500">

Churn Customers

</h3>

<p className="text-3xl font-bold text-red-600">

{data.summary.churn}

</p>

</div>






<div className="bg-white shadow-lg rounded-xl p-6">

<h3 className="text-gray-500">

Retained Customers

</h3>


<p className="text-3xl font-bold text-green-600">

{data.summary.no_churn}

</p>

</div>






<div className="bg-white shadow-lg rounded-xl p-6">


<h3 className="text-gray-500">

Churn Rate

</h3>


<p className="text-3xl font-bold text-orange-600">

{data.summary.churn_rate}%

</p>


</div>



</div>







{/* =========================
CHART GRID
========================= */}



<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">





{/* PIE */}

<div className="bg-white rounded-xl shadow-lg p-6">


<h2 className="text-xl font-bold mb-4">

Prediction Distribution

</h2>


<ResponsiveContainer width="100%" height={350}>


<PieChart>


<Pie

data={data.churn}

dataKey="value"

nameKey="name"

outerRadius={120}

label

>


{

data.churn.map(

(item,index)=>(


<Cell

key={index}

/>


)

)

}



</Pie>


<Tooltip/>


</PieChart>



</ResponsiveContainer>


</div>








{/* RISK BAR */}


<div className="bg-white rounded-xl shadow-lg p-6">


<h2 className="text-xl font-bold mb-4">

Customer Risk Levels

</h2>



<ResponsiveContainer width="100%" height={350}>


<BarChart data={data.risk}>


<XAxis dataKey="name"/>


<YAxis/>


<Tooltip/>


<Bar

dataKey="value"

/>


</BarChart>



</ResponsiveContainer>


</div>







{/* PROBABILITY TREND */}


<div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">


<h2 className="text-xl font-bold mb-4">

Prediction Probability Trend

</h2>



<ResponsiveContainer width="100%" height={350}>


<LineChart

data={data.probability_trend}

>


<CartesianGrid/>


<XAxis

dataKey="prediction_id"

/>


<YAxis/>


<Tooltip/>


<Line

type="monotone"

dataKey="probability"

/>



</LineChart>


</ResponsiveContainer>


</div>



</div>









{/* =========================
HIGH RISK TABLE
========================= */}



<div className="bg-white shadow-lg rounded-xl mt-10 p-6">


<h2 className="text-xl font-bold mb-5">

High Risk Customers

</h2>



<div className="overflow-x-auto">


<table className="w-full text-left">


<thead className="bg-gray-200">


<tr>


<th className="p-3">

Status

</th>


<th className="p-3">

Probability

</th>


<th className="p-3">

Risk

</th>


</tr>


</thead>




<tbody>


{

data.high_risk_customers.map(

(customer,index)=>(


<tr

key={index}

className="border-b hover:bg-gray-50"

>


<td className="p-3">


<span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">


{customer.prediction}


</span>


</td>




<td className="p-3 font-semibold">


{

(customer.probability*100)

.toFixed(1)

}%

</td>





<td className="p-3">


<span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">

High Risk

</span>


</td>



</tr>


)


)


}



</tbody>


</table>


</div>


</div>






</div>


);


}


export default Analytics;