<script lang="ts">
     import ElectionRoles from "../electionroles.svelte";
     let {data, form}=$props();
     let parties=$state([]);
     let categoryChecked:boolean[]=$state([]);
     if (form?.categories!=null && form.categories.length!=0) {
        categoryChecked=form.categories;
     }
     if (form?.parties!=null &&form?.parties!=undefined) {
         parties=JSON.parse(form?.parties);
     }
     let partyName=$state("");
</script>
<main>
    <div class="toast">
    </div>
    <div class="head">
        <h1>
        Cast your vote
        </h1>
    </div>
    <div class="body">
        <div class="categories">
            <form action="?/selectCategory" method="POST">
                <h4>Select your voting category</h4>
                    <button type="submit">Submit</button>
                    <ElectionRoles checked={categoryChecked} electionCategories={JSON.parse(data.electionCategories)}></ElectionRoles>
                </form>
            </div>
            <div class="parties">  
                <form action="?/selectCategory" method="POST">
                    {#if parties.length==0}
                    <div class="subText">
                        there are no parties
                    </div>
                    {:else if form?.hasVoted}
                    <div class="subText">
                        you have aldready voted
                    </div>
                    {:else if parties.length>0}
                    <div class="buttons">
                        {#each parties as party}
                        <input type="hidden" name="partyName" value={partyName}/>
                        <button  formaction="?/vote" onclick={async()=>{
                           partyName=party["name"];
                           alert("you voted for "+partyName);
                           }}>
                            <div class="number">
                                {party["number"]}
                            </div>
                            <div class="name">
                                {party["name"]}
                            </div>
                        </button>
                        {/each}
                    </div>
                    {/if}
                </form>
            </div>
        </div>
</main>
<style>
    @property --rotation {
  syntax: "<angle>";
  inherits: false;
  initial-value: 45deg;
}
.toast{
position: fixed;
background-color: green;
}
    main{
        width: 100vw;
        height: 100vh;
        margin: 0px;
        padding: 0px;
        background: rgb(255,178,0);
background: linear-gradient(45deg, rgba(255,178,0,1) 0%, rgba(217,22,86,1) 100%);
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
    }
    @keyframes spin{
        from{
            --rotation:0deg;
        }
        to{
            --rotation:360deg;
        }
    }
    .head{
        width: 100%;
        height: 3rem;
        background-color: #FF8C002E;
        justify-items: center;
        align-content: center;
    }
    .head >*{
        margin: 0px;
        width: 15rem;
        color: white;
        text-shadow: black 2px 2px 5px;
    }
    .body{
        width: 100%;
        height: 80%;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        color: white;
    }
    .body>*{
        height: 45%;
        max-width: 45%;
    }
    .categories{
        width: 30%;
        display: flex;
        flex-direction: column;
        align-items: start;
        padding-left: 1rem;
        padding-top: 1rem;
        font-size: 1.5em;
        border-radius: 2rem;
        box-shadow: 3px 3px 10px black,inset 3px 3px 10px black;
        background-color: #EB5B00;
        height: auto;
        text-shadow: 2px 2px 7px black;
    }
    .categories h4{
        margin: 0px;
        font-size: 1.5em;
        text-align: center;
    }
    .categories button{
        width: 6rem;
        height: 2.5rem;
        border-radius: 0.7rem;
        background-color: #640D5F;
        color: white;
        font-size: large;
    }
    .parties{
        width: 45%;
        height: 80%;
        border-radius: 0.9rem;
        box-shadow: 3px 3px 10px black,inset 3px 3px 10px black;
        background-color: #EB5B00;
        padding: 1rem;
    }
    .parties .buttons{
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        display: grid;
        grid-template-columns: repeat(4,1fr);
    }
    .parties button{
        width: 7rem;
        height: 7rem;
        background-color: #640D5F;
        border:0px;
        border-radius: 1.25rem;
        box-shadow: inset black 1px 1px 5px,black 3px 3px 7px;
        color: white;
        cursor: pointer;
        margin-top: 10px;
        margin-bottom: 10px;
        transition: background-color 0.3s linear;
    }
    .parties button:hover{
        background-color: #C302B9FF;
    }
    .parties button>.number{
        font-size: 3rem;
        font-weight: bolder;
        text-shadow: 3px 3px 5px black;
    }
    .parties button>.name{
        font-size: 1.2rem;
        font-weight: 100;
        text-shadow:  1px 1px 3px black;
    }
    .parties .subText{
        text-align: center;
        font-size: 1.5em;
    }
</style>