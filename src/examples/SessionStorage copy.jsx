const sessionStorageExample = () => {
  const fruitsArray = 

  // Set item in session storage
  sessionStorage.setItem("username", "JohnDoe");
  sessionStorage.setItem("age", 55) //String
  sessionStorage.setItem("isMalaysian, true") // Boolean

  sessionStorage.setItem(`fruits`, JSON.stringify(fruitsArray))
  
  //Try to get a non-existent item
  const nonExistenItem = sessionStorage.getItem("nonExistenKey");

  

  // Get item from session storage
  const username = sessionStorage.getItem("username");
  const age = sessionStorage.getItem(`age`)//String
  const isMalaysian = sessionStorage.getItem(`isMalaysian`)// String
  const storedFruits = sessionStorage.getItem("fruits")// Json String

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



export default sessionStorageExample;
