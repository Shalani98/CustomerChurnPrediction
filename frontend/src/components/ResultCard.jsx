function ResultCard({result}) {


    return (

        <div>


            <h2>
                Prediction Result
            </h2>


            <h3>
                {result.prediction}
            </h3>


            <p>
                Probability:
                {" "}
                {result.probability * 100}%
            </p>


        </div>

    );

}


export default ResultCard;