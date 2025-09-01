function calcular(){
    let valor = document.getElementById('valor').value;
    let entrada = document.getElementById('entrada').value;

    //Calculando o valor a pagar descontando a entrada
    let pagar = parseFloat(valor) - parseFloat(entrada);

    //Buscar as opções de financiamento
    let select = document.getElementById('select').value;

    if(select == '1x'){
        document.getElementById('valorapagar').value=pagar
    }
    else if(select == '12x'){
        document.getElementById('valorapagar').value=pagar/12
    }
    else if(select == '24x'){
        document.getElementById('valorapagar').value=pagar/24
    }
    else if(select == '48x'){
        document.getElementById('valorapagar').value=pagar/48
    }
}