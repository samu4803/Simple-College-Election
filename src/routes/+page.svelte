<script>
  import { goto } from "$app/navigation";
  let name = $state("");
</script>
<main>
  <div class="head">
    <svg
      width="1450"
      height="680"
      viewBox="0 0 67 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.224 5.52V7.38C4.224 7.988 4.088 8.428 3.816 8.7C3.552 8.964 3.112 9.096 2.496 9.096H1.968C1.352 9.096 0.908 8.964 0.636 8.7C0.372 8.428 0.24 7.988 0.24 7.38V2.22C0.24 1.604 0.372 1.164 0.636 0.9C0.908 0.636 1.352 0.504 1.968 0.504H2.496C3.112 0.504 3.552 0.636 3.816 0.9C4.088 1.164 4.224 1.604 4.224 2.22V4.2L2.592 4.02V2.16C2.592 2.12 2.572 2.1 2.532 2.1H1.932C1.892 2.1 1.872 2.12 1.872 2.16V7.44C1.872 7.48 1.892 7.5 1.932 7.5H2.532C2.572 7.5 2.592 7.48 2.592 7.44V5.52H4.224ZM8.68884 7.332C8.68884 7.94 8.55284 8.38 8.28084 8.652C8.01684 8.916 7.57684 9.048 6.96084 9.048H6.43284C5.81684 9.048 5.37284 8.916 5.10084 8.652C4.83684 8.38 4.70484 7.94 4.70484 7.332V2.268C4.70484 1.652 4.83684 1.212 5.10084 0.948C5.37284 0.684 5.81684 0.551999 6.43284 0.551999H6.96084C7.57684 0.551999 8.01684 0.684 8.28084 0.948C8.55284 1.212 8.68884 1.652 8.68884 2.268V7.332ZM6.39684 2.148C6.35684 2.148 6.33684 2.168 6.33684 2.208V7.392C6.33684 7.432 6.35684 7.452 6.39684 7.452H6.99684C7.03684 7.452 7.05684 7.432 7.05684 7.392V2.208C7.05684 2.168 7.03684 2.148 6.99684 2.148H6.39684ZM9.39769 9.012V2.208H9.16969L9.33769 0.611999H11.0297V7.404H13.3217L13.2257 9H11.0297V9.012H9.39769ZM14.0266 9.012V2.208H13.7986L13.9666 0.611999H15.6586V7.404H17.9506L17.8546 9H15.6586V9.012H14.0266ZM18.4797 9V2.196H18.2517L18.4197 0.599999H21.8517L21.7557 2.196H20.1117V3.996H21.5877L21.4917 5.592H20.1117V7.404H21.8517L21.7557 9H18.4797ZM24.3218 5.604L24.4178 4.008H26.4338V7.332C26.4338 7.94 26.2978 8.38 26.0258 8.652C25.7618 8.916 25.3218 9.048 24.7058 9.048H24.0578C23.4418 9.048 22.9978 8.916 22.7258 8.652C22.4618 8.38 22.3298 7.94 22.3298 7.332V2.268C22.3298 1.652 22.4618 1.212 22.7258 0.948C22.9978 0.684 23.4418 0.551999 24.0578 0.551999H24.7058C25.3218 0.551999 25.7618 0.684 26.0258 0.948C26.2978 1.212 26.4338 1.652 26.4338 2.268V3.456L24.8018 3.276V2.208C24.8018 2.168 24.7818 2.148 24.7418 2.148H24.0218C23.9818 2.148 23.9618 2.168 23.9618 2.208V7.392C23.9618 7.432 23.9818 7.452 24.0218 7.452H24.7418C24.7818 7.452 24.8018 7.432 24.8018 7.392V5.604H24.3218ZM27.1399 9V2.196H26.9119L27.0799 0.599999H30.5119L30.4159 2.196H28.7719V3.996H30.2479L30.1519 5.592H28.7719V7.404H30.5119L30.4159 9H27.1399ZM33.3743 9V2.196H33.1463L33.3143 0.599999H36.7463L36.6503 2.196H35.0063V3.996H36.4823L36.3863 5.592H35.0063V7.404H36.7463L36.6503 9H33.3743ZM37.4524 9.012V2.208H37.2244L37.3924 0.611999H39.0844V7.404H41.3764L41.2804 9H39.0844V9.012H37.4524ZM41.9055 9V2.196H41.6775L41.8455 0.599999H45.2775L45.1815 2.196H43.5375V3.996H45.0135L44.9175 5.592H43.5375V7.404H45.2775L45.1815 9H41.9055ZM49.7396 5.52V7.38C49.7396 7.988 49.6036 8.428 49.3316 8.7C49.0676 8.964 48.6276 9.096 48.0116 9.096H47.4836C46.8676 9.096 46.4236 8.964 46.1516 8.7C45.8876 8.428 45.7556 7.988 45.7556 7.38V2.22C45.7556 1.604 45.8876 1.164 46.1516 0.9C46.4236 0.636 46.8676 0.504 47.4836 0.504H48.0116C48.6276 0.504 49.0676 0.636 49.3316 0.9C49.6036 1.164 49.7396 1.604 49.7396 2.22V4.2L48.1076 4.02V2.16C48.1076 2.12 48.0876 2.1 48.0476 2.1H47.4476C47.4076 2.1 47.3876 2.12 47.3876 2.16V7.44C47.3876 7.48 47.4076 7.5 47.4476 7.5H48.0476C48.0876 7.5 48.1076 7.48 48.1076 7.44V5.52H49.7396ZM51.2779 9V2.196H50.1619V0.599999H54.0139V2.196H52.9099V9H51.2779ZM54.7258 9V2.196H54.4978L54.6658 0.599999H56.3578V9H54.7258ZM60.8842 7.332C60.8842 7.94 60.7482 8.38 60.4762 8.652C60.2122 8.916 59.7722 9.048 59.1562 9.048H58.6282C58.0122 9.048 57.5682 8.916 57.2962 8.652C57.0322 8.38 56.9002 7.94 56.9002 7.332V2.268C56.9002 1.652 57.0322 1.212 57.2962 0.948C57.5682 0.684 58.0122 0.551999 58.6282 0.551999H59.1562C59.7722 0.551999 60.2122 0.684 60.4762 0.948C60.7482 1.212 60.8842 1.652 60.8842 2.268V7.332ZM58.5922 2.148C58.5522 2.148 58.5322 2.168 58.5322 2.208V7.392C58.5322 7.432 58.5522 7.452 58.5922 7.452H59.1922C59.2322 7.452 59.2522 7.432 59.2522 7.392V2.208C59.2522 2.168 59.2322 2.148 59.1922 2.148H58.5922ZM61.593 9V2.196H61.365L61.533 0.599999H63.225L64.593 5.16V0.599999H66.225V9H64.593L63.225 4.44V9H61.593Z"
        fill="white"
      />
    </svg>
  </div>
  <div class="left-body">
    <form action="?/caste" method="POST">
      <div class="box">
        <label for="name">User name </label>
        <input bind:value={name} type="text" name="name" />
      </div>
      <div class="buttons">

        {#if name != ""}
        <button>Caste Vote</button>
        {:else}
        Please enter your name
        {/if}
    </div>
  </form>
  </div>
  <div class="right-body">
    <div class="buttons">
      <button onclick={()=>{goto("/election")}}>Join ELection</button>
      <button onclick={()=>{goto("/results")}}>Results</button>
    </div>
  </div>
</main>

<style>
  main {
    width: 100vw;
    height: 100vh;
    justify-items: center;
    /* background-image: url("../images/votingbackground.jpg"); */
    background: rgb(255,178,0);
    background: linear-gradient(45deg, rgba(255,178,0,1) 0%, rgba(217,22,86,1) 100%);
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
    overflow: hidden;
  }
  svg path {
    fill: transparent;
    stroke: white;
    stroke-width: 0.1;
    stroke-dasharray: 50;
    stroke-dashoffset: 50;
    animation: text-animation 7s ease-in-out 1 forwards;
    animation-iteration-count: 1;
  }
  .left-body {
    grid-area: 1/1/-1/2;
    width: 50vw;
    background-color: #ff620061;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
  }
  .right-body {
    width: 50vw;
    background-color: red;
    grid-column: -2/-1;
    grid-row: 1/-1;
    background-image: url("../images/votingbackground.jpg");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
  }
  .head {
    width: 100vw;
    height: 100vh;
    grid-column: 1/-1;
    grid-row: 1/-1;
    margin: 0px;
    color: white;
    text-shadow: black 2px 2px 5px;
    font-size: 10rem;
    animation-fill-mode: forwards;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .right-body .buttons{
    width: 100%;
    height:7% ;
    background-color: rgba(255, 68, 0, 0.756);
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: center;
  }
  .right-body button {
    background-color: transparent;
    border: 0px;
    padding: 0px;
    margin: 0px;
    cursor: pointer;
    color: white;
    box-shadow: none;
    height: 1rem;
    font-size: 1.2em;
  }

  .left-body,
  .right-body {
    filter: opacity(0%);
    animation: fade 2s ease-in forwards;
    animation-delay:7s;
  }
  form {
    height: 70%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    padding-top: 2rem;
    padding-bottom: 2rem;
    text-shadow: black 2px 2px 5px;
    color: white;
    font-size: 2em;
  }
  form button {
    width: 8rem;
    height: 3.5rem;
    background-color: #640D5F;
    color: white;
    border: 0px;
    border-radius: 0.5rem;
    box-shadow:
    3px 3px 7px #350733FF,
      inset 2px 2px 5px #AE17A6FF;
    font-size: 1.3rem;
    cursor: pointer;
}
  input {
    width: 30rem;
    height: 3rem;
    border-radius: 0.2rem;
    box-shadow: 1px 1px 7px black;
    padding-left: 5px;
    margin-top: 2rem;
    font-size: 2rem;
  }
  form .box {
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 4em;
  }
  @keyframes text-animation {
    0% {
      stroke-dashoffset: 50;
      transform: translateY(200%);
    }
    25% {
      transform: translateY(0%);
    }
    40% {
      fill: transparent;
      stroke: white;
      stroke-width: 0.1;
    }
    50% {
      stroke-width: 0.15;
      stroke: black;
      fill: white;
      stroke-dashoffset: 0;
    }
    60% {
      stroke: black;
      fill: white;
    }
    65% {
      stroke: white;
    }
    75% {
      transform: translateY(0%);
      fill: transparent;
      stroke: white;
    }
    100% {
      transform: translateY(-200%);
    }
  }
  @keyframes fade {
    0% {
      filter: opacity(0%);
    }
    100% {
      filter: opacity(100%);
    }
  }
</style>
