let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];


let newRevenues = [];
let part;

function check(revenues){
    for ( let i = 0; i< revenues.length; i++){
        if ( revenues[i] < 0){
            console.log("True");
        break;
        }else{
            console.log("False");       
        break;   
        }
    }
}
check(revenues);

function netProfits(revenues){
    for( let i = 0;i<revenues.length;i++){
        newRevenues[i] = revenues[i] * 0.9;
    }
    console.log(newRevenues);
}
netProfits(revenues);

