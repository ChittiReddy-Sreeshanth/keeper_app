import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import Fab from "@mui/material/Fab";
import Zoom from "@mui/material/Zoom";

function CreateArea(props) {
  const [inputText, setInputText] = useState({ title: "", content: "" });
  const [showStat, setShowStat] = useState(false);

  function changeStatState() {
    setShowStat(true);
  }

  function titleChangeHandler(event) {
    setInputText({ ...inputText, title: event.target.value });
  }

  function textAreaChangeHandler(event) {
    setInputText({ ...inputText, content: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = inputText.title.trim();
    const trimmedContent = inputText.content.trim();

    if (!trimmedTitle || !trimmedContent) {
      alert("Both Title and Content are required.");
      return;
    }

    props.onClick(inputText);
    setInputText({ title: "", content: "" });
    setShowStat(false);
  }

  return (
    <form className="create-note" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        onChange={titleChangeHandler}
        value={inputText.title}
        style={{ display: showStat ? null : "none" }}
      />
      <textarea
        name="content"
        placeholder="Take a note..."
        rows={showStat ? "3" : "1"}
        onChange={textAreaChangeHandler}
        value={inputText.content}
        onClick={changeStatState}
      />
      <Zoom in={showStat}>
        <Fab type="submit">
          <AddIcon />
        </Fab>
      </Zoom>
    </form>
  );
}

export default CreateArea;
