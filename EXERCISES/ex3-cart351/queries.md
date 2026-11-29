**This project was done by Nerly Cadet and Philippe Beauchemin.**

# QUERY THREE
*"Select all entries in the collection where the after_mood is positive"*;

we wrote:  

    results = mongo.db.dataStuff.find({'$or':[{'after_mood': 'calm'}, {'after_mood':'neutral'}, {'after_mood':'happy'}, {'after_mood':'serene'}, {'after_mood':'well'}]})
    return({"results": results, "positive_moods": positive_moods})

what this does, is thast mongo.db accesses my own mongo database, dataStuff is our the collection where our document is. Then we use .find(), so that python knows to which collection to search through and find all of the datas that match our query. Finally, '$or' is the logical operator that will return the results where all the entries where the after_mood matches at least one mood that is considered positive, such as calm, neutral, happy, serene or well. 

# QUERY FOUR
*"Select all entries in the collection & sort each entry by associated event name"*;

we wrote:

    results = mongo.db.dataStuff.find().sort("event_name", 1)
    return({"results": results})

we used .sort() to sort each entry by associated event name. Within the parenthese, "event_name" is what we want to sort, and the chosen number is how we want the data to be sorted. In this case, we wanted it in ascending (alaphabetical) order, therefore we wrote 1. 

# QUERY FIVE
*"Select all entries in the collection that occur on a Monday or a Tuesday and sort them by the event_affect_strength"*;

We wrote: 

    results = mongo.db.dataStuff.find({'$or':[{'day':'Monday'}, {'day':'Tuesday'}]}).sort("event_affect_strength",1)
    return({"results": results})

firstly, we used .find(), so that python could search through the list we wanted, which was the 'day' array. In this query, we wanted only monday or tuesday, that is why we used '$or'. After accessing the specific days, we .sort() them by their respective envent_affect_strength. Finally, we sorted it in ascending order, once again, therefore we used 1. 

# QUERY SIX
*"Select all entries in the collection where both the start_mood and after_mood fall into the negative category and sort the entries by weather."*;

We wrote: 

    results = mongo.db.dataStuff.find(
        {'$and':[{'$or':[{'after_mood': 'sad'}, {'after_mood':'angry'}, {'after_mood':'neutral'}, {'after_mood':'calm'}, {'after_mood':'anxious'}, {'after_mood':'moody'}, {'after_mood':'hurt'}]}, {'$or':[{'start_mood': 'sad'}, {'start_mood':'angry'}, {'start_mood':'neutral'}, {'start_mood':'calm'}, {'start_mood':'anxious'}, {'start_mood':'moody'}, {'start_mood':'hurt'}]}]}).sort("weather", 1)
    return({"results": results})

firstly, we used .find() to let python know which arrays to access, such as the entries that match our query's conditions. In this case, it is the after_mood and start_mood arrays. Then, we used '$and', which is a logical operator which makes sure that both conditions, such as negative start_mood AND after_mood are all true for the results to be retured. Within '$and' we use '$or' twice; Once for after_mood, second for start_mood, because each mood could match any one of the moods listed in our negative category, since the moods themselves were the same, but happened at different moments (start vs after). Finally, we sorted (.sort()) the arrays by their respective weathers. We wanted their data to be sorted in an ascending order, so we wrote 1. 