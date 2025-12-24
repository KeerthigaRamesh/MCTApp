import React, { useEffect, useState } from 'react';
import CustomHeader from '../../component/Header/CustomHeader';
import Container from '../../component/Container/Container';
import CustomFooter from '../../component/Footer/CustomFooter';
import SearchInputBox from '../../component/SearchInputBox/SearchInputBox';
import { View, FlatList, Alert, Text } from 'react-native';
import MembersListItem from './MembersListItem';
import handleError from '../../component/ErrorHandler/ErrorHandler';
import Spinner from '../../component/Spinner/Spinner';
import { postData } from '../../api/ApiService';
import { useNavigation } from '@react-navigation/native';

function MembersList() {
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [dataList, setDataList] = useState([]);
    const navigation = useNavigation();

    const handleInputSearchChange = (value) => {
        console.log("search value"," as"+value);
        setSearch(value);
    };

    const fetchMembersList = async () => {
        setLoading(true);
        try {
            console.log("api calling "," sea "+search);
            const response = await postData('/member-list', { search: search });
            if (response && response.status === 'success') {
                setDataList(response.data);
            } else {
                setDataList([]);
            }
        } catch (error) {
            if (error?.response?.data?.status === "error") {
                Alert.alert(
                    "Error",
                    error?.response?.data?.error || "An error occurred."
                );
            } else {
                await handleError(error, false);
            }
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        const handler = setTimeout(() => {
            fetchMembersList();
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search])

    const handleRefresh = () => {
        fetchMembersList()
    };

    const gotoAddMember = () => {
        navigation.navigate('AddMembers', { onGoBack: handleRefresh })
    }

    return (
        <View className="flex-1 bg-white">
            <CustomHeader name="Members List" isBackIcon={true} />
            <SearchInputBox
                value={search}
                onChangeText={handleInputSearchChange}
            />
            <Container paddingBottom={80}>
                <View className="mb-4">
                    {loading ? (
                        <Spinner visible={true} textContent="Loading..." />
                    ) : (
                        <View>
                            {!loading && dataList.length === 0 ? (
                                <View className="flex-1 justify-center items-center" style={{ height: 300 }}>
                                    <Text className="text-sm text-custom-black font-semibold">
                                        No Data Found
                                    </Text>
                                </View>
                            ) : (
                                <FlatList
                                    data={dataList}
                                    keyExtractor={(item, index) => index.toString()}
                                    renderItem={({ item }) => (
                                        <MembersListItem
                                            item={item}
                                        />
                                    )}
                                />
                            )}
                        </View>
                    )}
                </View>
            </Container>
            <CustomFooter isAddMember={true} gotoAddMember={gotoAddMember} />
        </View>
    );
}

export default MembersList;
