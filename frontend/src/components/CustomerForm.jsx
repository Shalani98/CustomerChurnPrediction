import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import ResultCard from "./ResultCard";
import "./CustomerForm.css";


function CustomerForm() {

    const navigate = useNavigate();

    const [result, setResult] = useState(null);


    const [customer, setCustomer] = useState({

        gender: "Male",
        SeniorCitizen: 0,
        Partner: "Yes",
        Dependents: "No",

        tenure: 12,

        PhoneService: "Yes",
        MultipleLines: "No",

        InternetService: "DSL",
        OnlineSecurity: "Yes",
        OnlineBackup: "No",
        DeviceProtection: "No",
        TechSupport: "Yes",
        StreamingTV: "No",
        StreamingMovies: "No",

        Contract: "Month-to-month",
        PaperlessBilling: "Yes",
        PaymentMethod: "Electronic check",

        MonthlyCharges: 70,
        TotalCharges: 850

    });



    const handleChange = (e) => {

    const { name, value } = e.target;


    setCustomer({

        ...customer,

        [name]:

        (
            name === "SeniorCitizen" ||
            name === "tenure" ||
            name === "MonthlyCharges" ||
            name === "TotalCharges"

        )
        ? Number(value)
        : value

    });

};




   const handleSubmit = async(e)=>{

    e.preventDefault();


    const requestData = {

        gender: customer.gender,

        SeniorCitizen: Number(customer.SeniorCitizen),

        Partner: customer.Partner,

        Dependents: customer.Dependents,

        tenure: Number(customer.tenure),

        PhoneService: customer.PhoneService,

        MultipleLines: customer.MultipleLines,

        InternetService: customer.InternetService,

        OnlineSecurity: customer.OnlineSecurity,

        OnlineBackup: customer.OnlineBackup,

        DeviceProtection: customer.DeviceProtection,

        TechSupport: customer.TechSupport,

        StreamingTV: customer.StreamingTV,

        StreamingMovies: customer.StreamingMovies,

        Contract: customer.Contract,

        PaperlessBilling: customer.PaperlessBilling,

        PaymentMethod: customer.PaymentMethod,

        MonthlyCharges: Number(customer.MonthlyCharges),

        TotalCharges: Number(customer.TotalCharges)

    };


    console.log("Sending:", requestData);



    try{

        const response = await API.post(
            "/predict",
            requestData
        );


        setResult(response.data);


    }

    catch(error){

        console.log(
            "API Error:",
            error.response?.data
        );


        alert(
            JSON.stringify(error.response?.data)
        );

    }


};




    const serviceFields = [

        "PhoneService",
        "MultipleLines",
        "OnlineSecurity",
        "OnlineBackup",
        "DeviceProtection",
        "TechSupport",
        "StreamingTV",
        "StreamingMovies"

    ];



return (

<div className="customer-container">


<div className="customer-card">


<h1 className="customer-title">
Customer Churn Prediction
</h1>



<form onSubmit={handleSubmit}>


{/* Customer Information */}

<div className="form-section">

<h2>Customer Information</h2>


<div className="form-grid">


<div className="form-group">

<label>Gender</label>

<select
name="gender"
value={customer.gender}
onChange={handleChange}
>

<option>Male</option>
<option>Female</option>

</select>

</div>



<div className="form-group">

<label>Senior Citizen</label>

<select
name="SeniorCitizen"
value={customer.SeniorCitizen}
onChange={handleChange}
>

<option value="0">No</option>
<option value="1">Yes</option>

</select>

</div>



<div className="form-group">

<label>Partner</label>

<select
name="Partner"
value={customer.Partner}
onChange={handleChange}
>

<option>Yes</option>
<option>No</option>

</select>

</div>



<div className="form-group">

<label>Dependents</label>

<select
name="Dependents"
value={customer.Dependents}
onChange={handleChange}
>

<option>Yes</option>
<option>No</option>

</select>

</div>


</div>

</div>





{/* Account Information */}


<div className="form-section">

<h2>Account Information</h2>


<div className="form-grid">



<div className="form-group">

<label>Tenure (Months)</label>

<input

type="number"

name="tenure"

value={customer.tenure}

onChange={handleChange}

/>

</div>




<div className="form-group">

<label>Contract</label>

<select

name="Contract"

value={customer.Contract}

onChange={handleChange}

>

<option>Month-to-month</option>
<option>One year</option>
<option>Two year</option>

</select>

</div>




<div className="form-group">

<label>Paperless Billing</label>

<select

name="PaperlessBilling"

value={customer.PaperlessBilling}

onChange={handleChange}

>

<option>Yes</option>
<option>No</option>

</select>

</div>




<div className="form-group">

<label>Payment Method</label>

<select

name="PaymentMethod"

value={customer.PaymentMethod}

onChange={handleChange}

>

<option>Electronic check</option>
<option>Mailed check</option>
<option>Bank transfer (automatic)</option>
    <option>Credit card (automatic)</option>

</select>


</div>


</div>


</div>






{/* Service Information */}


<div className="form-section">


<h2>Service Information</h2>


<div className="form-grid">



<div className="form-group">

<label>Internet Service</label>


<select

name="InternetService"

value={customer.InternetService}

onChange={handleChange}

>

<option>DSL</option>
<option>Fiber optic</option>
<option>No</option>

</select>


</div>



{

serviceFields.map((field)=>(

<div className="form-group" key={field}>

<label>{field}</label>


<select

name={field}

value={customer[field]}

onChange={handleChange}

>

<option>Yes</option>
<option>No</option>
<option>No internet service</option>
<option>No phone service</option>


</select>


</div>


))


}



</div>


</div>








{/* Billing Information */}


<div className="form-section">


<h2>Billing Information</h2>


<div className="form-grid">



<div className="form-group">

<label>Monthly Charges</label>


<input

type="number"

name="MonthlyCharges"

value={customer.MonthlyCharges}

onChange={handleChange}

/>


</div>





<div className="form-group">

<label>Total Charges</label>


<input

type="number"

step="0.01"

name="TotalCharges"

value={customer.TotalCharges}

onChange={handleChange}

/>


</div>



</div>


</div>






<button className="predict-btn">

Predict Churn

</button>

<button

type="button"

className="analytics-btn"

onClick={() => navigate("/analytics")}

>

View Analytics

</button>


</form>




{

result &&

<ResultCard result={result}/>

}



</div>


</div>

);


}


export default CustomerForm;