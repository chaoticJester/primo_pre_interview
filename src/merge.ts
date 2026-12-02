export function merge(collection_1: number[] , collection_2:number[] , collection_3:number[] ): number[]  {
  let size1 = collection_1.length;
  let size2 = collection_2.length;
  let size3 = collection_3.length;
  let mergeArray1: number[] = [];

  let index1 = 0, index2 = 0;
  while (index1 < size1 && index2 < size2) {
    if (collection_1[index1] < collection_2[index2]) {
      mergeArray1.push(collection_1[index1]);
      index1 += 1;
    } else {
      mergeArray1.push(collection_2[index2]);
      index2 += 1;
    }
  }
  mergeArray1 = mergeArray1.concat(collection_1.slice(index1), collection_2.slice(index2));

  let mergeArray2: number[] = [];
  let indexMerge = 0, index3 = size3 - 1;
  while (indexMerge < mergeArray1.length && index3 >= 0) {
    if (mergeArray1[indexMerge] < collection_3[index3]) {
      mergeArray2.push(mergeArray1[indexMerge]);
      indexMerge += 1;
    } else {
      mergeArray2.push(collection_3[index3]);
      index3 -= 1;
    }
  }

  if (index3 >= 0) {
    while (size3 >= 0) {
      mergeArray2.push(collection_3[index3]);
      index3 -= 1;
    }
  } else {
    mergeArray2 = mergeArray2.concat(mergeArray1.slice(indexMerge));
  }
  
  return mergeArray2;
}