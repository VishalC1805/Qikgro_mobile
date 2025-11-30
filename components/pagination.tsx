import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface PaginateInterface {
  pageCount: number;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

const Paginate: React.FC<PaginateInterface> = ({
  pageCount,
  currentPage,
  setCurrentPage,
}) => {
  const handlePageClick = (page: number) => {
    setCurrentPage(page + 1);
  };

  const renderPaginationButtons = () => {
    let buttons = [];
    let startPage = Math.max(currentPage - 1, 1);
    let endPage = Math.min(startPage - +2, pageCount);

    if (currentPage > 1) {
      buttons.push(
        <TouchableOpacity
          key="prev"
          style={styles.paginationButton}
          onPress={() => handlePageClick(currentPage - 2)}>
          <Text>Previous</Text>
        </TouchableOpacity>
      );
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <TouchableOpacity
          key={i}
          activeOpacity={1}
          style={[
            styles.paginationButton,
            i === currentPage && styles.paginationActive,
          ]}
          onPress={() => handlePageClick(i - 1)}>
          <Text style={i === currentPage ? styles.whiteText : styles.blackText}>
            {i}
          </Text>
        </TouchableOpacity>
      );
    }

    if (currentPage < pageCount) {
      buttons.push(
        <TouchableOpacity
          key="next"
          style={styles.paginationButton}
          onPress={() => handlePageClick(currentPage)}>
          <Text>Next</Text>
        </TouchableOpacity>
      );
    }

    return buttons;
  };

  return (
    <View style={styles.container}>
      <View style={styles.paginationContainer}>
        {renderPaginationButtons()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  paginationButton: {
    padding: 10,
    borderColor: "#aaa",
    borderWidth: 1,
    borderRadius: 5,
    margin: 2,
    alignItems: "center",
  },
  blackText: {
    color: "black",
  },
  whiteText: {
    color: "white",
  },
  paginationActive: {
    backgroundColor: "#4267b2",
    borderColor: "#4267b2",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
});

export default Paginate;
