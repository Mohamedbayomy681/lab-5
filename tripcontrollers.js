const retrieveAllTrips = (req, res) => {
    const allTrips = getTripWithDailyCost();
    res.status(200).json({
        satus: 'success',
        message: 'trips recieved successfully',
        results: alltrips.length,
        data: 'allTrips',

});
};