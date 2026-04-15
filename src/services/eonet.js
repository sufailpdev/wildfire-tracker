export const fetchWildfires = async() => {
    try{
        const res = await fetch(
            "https://eonet.gsfc.nasa.gov/api/v3/events?category=wildfires&status=open"
        );
        const data = await res.json();
        return data.events;
    }catch(err){
        console.error("EONET fetch error: ", err);
        return[];
    }
};