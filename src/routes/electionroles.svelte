<script lang="ts">
    let {checked=[false,false,false,false],electionCategories=[]}=$props();
</script>
<div class="options">

    {#if electionCategories.length==0}
    No Election
    {:else}
    {#each electionCategories as election}
    <div class="option">

        <input checked={checked[electionCategories.indexOf(election)]} type="radio" id={election} name="vote" value={electionCategories.indexOf(election)} />
        <label for={election}>{election}</label>
    </div>
    {/each}
    {/if}
</div>
<style>
.options{
    display: flex;
    width: 6em;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: start;
}
.option{
    padding-top: 10%;
    padding-bottom: 10%;
}
input{
    width:  1.2em;
    height:  1.2em;
}
label{
    font-size: 1em;
}
</style>
