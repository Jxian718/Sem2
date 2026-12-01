const LocalStorageExample = () => {
  const fruitsArray = 

  // Set item in local storage
  localStorage.setItem("username", "JohnDoe");
  localStorage.setItem("age", 55) //String
  localStorage.setItem("isMalaysian, true") // Boolean

  localStorage.setItem(`fruits`, JSON.stringify(fruitsArray))
  
  //Try to get a non-existent item
  const nonExistenItem = localStorage.getItem("nonExistenKey");

  

  // Get item from local storage
  const username = localStorage.getItem("username");
  const age = localStorage.getItem(`age`)//String
  const isMalaysian = localStorage.getItem(`isMalaysian`)// String
  const storedFruits = localStorage.getItem("fruits")// Json String

  const convertedIntoArrayFruits = JSON.parse(storedFruits)

  console.log(storedFruits)
  console.log(typeof(isMalaysian))



  return (
  <div>
    <ul>
        {convertedIntoArrayFruits.map((fruits, inedx) =>
        <li key={inedx}>{fruits}</li>
        )}
    </ul>
  </div>
  )
} 



export default LocalStorageExample;
