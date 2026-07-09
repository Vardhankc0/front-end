export default function ActivityCard({activity}){

    return(

        <div style={{
            border:"1px solid gray",
            padding:"15px",
            marginBottom:"10px"
        }}>

            <h3>{activity.type}</h3>

            <p>Duration : {activity.duration} mins</p>

            <p>Calories : {activity.caloriesBurned}</p>

            <p>{activity.startTime}</p>

        </div>

    )

}