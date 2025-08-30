<script lang="ts">
  import { goto } from '$app/navigation';

    let {data}=$props();
    let categories:String[]=JSON.parse(data.categories)
</script>
<main>
    <div class="head">
        RESULTS
    </div>
    {#each categories as category}
    <button onclick={()=>{goto("/results/"+category)}}>
        {category}
    </button>
    {/each}
</main>
<style>
    main{
        width: 100vw;
        height: 100vh;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-evenly;
        background: rgb(255,178,0);
        background: linear-gradient(45deg, rgba(255,178,0,1) 0%, rgba(217,22,86,1) 100%);
    }
    .head{
        position: fixed;
        top: 0;
        width: 100vw;
        height: 5rem;
        background-color: #FF6200C2;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 5rem;
        color: white;
        text-shadow: 3px 3px 7px black;
        box-shadow: 1px 1px 17px #ffffff6a;
    }
    button{
        width: 15%;
        height: 25%;
        background-color: #640D5F;
        color: white;
        border-radius: 1.5rem;
        box-shadow: inset 3px 3px 15px #AC17A4FF,5px 5px 17px #2B0629FF;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 2rem;
        border: 0px;
        cursor: pointer;
    }
</style>