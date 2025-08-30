<script>
  import ElectionRoles from "../electionroles.svelte";
  let { data } = $props();
</script>

<main>
  <form action="" method="POST">
    <div class="partydetails">
      <label for="name">Party Name </label>
      <input type="text" name="name" id="name" />
      <label for="number"> Party Number </label>
      <input type="number" name="number" id="number" />
    </div>
    <div class="roles">
        Stand For:
      <ElectionRoles electionCategories={JSON.parse(data.electionCategories)}
      ></ElectionRoles>
    </div>
    <button type="submit">join Election</button>
  </form>
</main>

<style>
  main {
    width: 100vw;
    height: 100vh;
    background: rgb(255,178,0);
    background: linear-gradient(45deg, rgba(255,178,0,1) 0%, rgba(217,22,86,1) 100%);
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    justify-items: center;
    align-content: center;
  }
  form {
    width: 25%;
    height: 85%;
    display: flex;
    flex-direction: column;
    background-color: #ff6200de;
    justify-content: space-evenly;
    align-items: center;
    text-align: center;
    padding-top: 2rem;
    padding-bottom: 2rem;
    text-shadow: black 2px 2px 5px;
    color: white;
    font-size: 1.5em;
    border-radius: 2rem;
    box-shadow: inset 1px 1px 8px black;
  }
  
  form button {
    width: 40%;
    height: 15%;
    background-color: #640D5F;
    color: white;
    border: 0px;
    border-radius: 0.5rem;
    box-shadow:
      2px 2px 7px #460943,
      inset 1px 1px 3px #bb1ab3;
    font-size: 0.7em;
  }
  .partydetails{
    height: 40%;
    width: 70%;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: space-evenly;
  }
  .roles{
    width: 70%;
    margin-top: 1rem;
    display: flex;
    flex-direction: column;
    align-items: start;
  }

  .partydetails input{
width: 12rem;
height: 1.5rem;
  }
</style>
