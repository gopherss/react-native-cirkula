import { useStoreStore } from "@/src/store/useStoreStore";
import { useCallback, useEffect, useState } from "react";

const useHomeScreen = () => {
    const { stores, loading, error, loadStores } = useStoreStore();
    const [refreshing, setRefreshing] = useState<boolean>(false);
  
    const onRefresh = useCallback(async () => {
      try {
        setRefreshing(true)
        await loadStores()
      } catch (error) {
        console.log(error)
      } finally {
        setRefreshing(false)
      }
    }, [])
  
    useEffect(() => {
      loadStores()
    }, [])
  
    return {
        loading,
        error,
        stores,
        refreshing,
        onRefresh
  }
}

export default useHomeScreen;