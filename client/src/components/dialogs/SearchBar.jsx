import React from "react";
import Dialog from "@mui/material/Dialog";
import { DialogTitle, InputAdornment, Stack, TextField } from "@mui/material";
import { useInputValidation } from "6pp";

const SearchBar = () => {
  const search = useInputValidation();

  return (
    <Dialog open={true}>
      <Stack p={"2rem"} direction={"column"} width={"25rem"}>
        <DialogTitle textAlign={"center"}>Find People</DialogTitle>
        <TextField
          label=""
          value={search.value}
          onChange={search.changeHandler}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SeachIcon />
              </InputAdornment>
            ),
          }}
        />
      </Stack>
    </Dialog>
  );
};

export default SearchBar;
