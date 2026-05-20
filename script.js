async function findDog() {

  // Step 1 — get what the user typed
  const dogId = document.getElementById('dogId').value;

  // Step 2 — validate it's not empty
  if (!dogId) {
    document.getElementById('dogInfo').textContent = 'Please enter an ID!';
    return; // stop the function here if empty
  }

  // Step 3 — try to fetch from the API
  try {
    const response = await fetch(`https://dog-vidi.vercel.app/dogs/${dogId}`);

    // Step 4 — check if the response was successful
    if (!response.ok) {
      document.getElementById('dogInfo').textContent = 'Dog not found!';
      return;
    }

    // Step 5 — convert response to JavaScript object
    const dog = await response.json();

    // Step 6 — style age dynamically
    const ageColor = dog.age <= 3 ? 'green' : 'blue';

    // Step 7 — display the result using template literals
    document.getElementById('dogInfo').innerHTML = `
      <p>Name: ${dog.name}</p>
      <p>Breed: ${dog.breed}</p>
      <p style="color: ${ageColor}">Age: ${dog.age}</p>
    `;

  } catch (error) {
    // Runs if the network completely fails
    document.getElementById('dogInfo').textContent = 'Dog not found!';
  }
}