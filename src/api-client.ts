import axios from "axios";
import { API_SERVER_URL } from "./public-config";

export const fetchContestList = async () => {
    try {
        const response = await axios.get(`${API_SERVER_URL}/contests`); 
        return response.data.contests;
    } catch (error) {
        console.error("Error fetching contests data:", error);
        throw error;
    }
};

export const fetchContest = async (contestid: string) => {
    try {
        const response = await axios.get(`${API_SERVER_URL}/contests/${contestid}`); 
        return response.data.contest;
    } catch (error) {
        console.error("Error fetching contests data:", error);
        throw error;
    }
};

export const addNewName = async (contestid: string, newNameValue: string) => {
    try {
        const response = await axios.post(`${API_SERVER_URL}/contests/${contestid}`, { name: newNameValue });
        return response.data.updatedContest;
    } catch (error) {
        console.error("Error adding new name:", error);
        throw error;
    }
};

export const addNewContest = async (newContest: { contestName: string; categoryName: string; description: string }) => {
    try {
        const response = await axios.post(`${API_SERVER_URL}/contests`, newContest);
        return response.data.contest;
    } catch (error) {
        console.error("Error adding new contest:", error);
        throw error;
    }
};
