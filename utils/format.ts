export const formatCUrrency = (amount:number|null)=>{
    const value = amount || 0;
    return Intl.NumberFormat('en-US',{
        style:'currency',
        currency:'INR',
    }).format(value);
};