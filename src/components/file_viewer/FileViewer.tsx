'use client'

import { ActionResponse, FilearchFile } from "@/filearch_api/FilearchAPI";
import { FilearchFolder } from "@/filearch_api/folder";

import { ChangeEvent, useEffect, useState } from "react";
import { DownloadImage } from "./actions/DownloadImage";
import { Accordion, Button, Form } from "react-bootstrap";
import TagSearch from "./TagSearch";
import { FilearchTag } from "@/filearch_api/tag";
import TagViewItem, { TagItem } from "./TagViewItem";
import ShareTagModal from "./ShareTagModal";
import { GetTagsForFile } from "./actions/Tags";
import { GetFolderPath } from "./actions/FileActions";
import FileViewerCommon from "./FileViewerCommon";





export default function FileViewer({fileData, height, groupViewId}:{fileData:FilearchFile, height:string|number, groupViewId?:number|undefined}) {
  if (fileData === undefined) {
    return (
      <div><h1>File Data incomplete. Please contact support.</h1></div>
    );
  }

  

  const [showTagModal, setShowTagModal] = useState<boolean>(false);
  const [tagModalTagData, setTagModalTagData] = useState<TagItem|undefined>(undefined);

  function onShowTagModal2(tagData:TagItem) {
    setShowTagModal(true);
    setTagModalTagData(tagData);
  }

  function onTagModalHideCallback() {
    setShowTagModal(false);
  }

  

  

  return (
    <>
      <ShareTagModal
        show={showTagModal}
        tagItemToShow={tagModalTagData}
        onHideCallback={onTagModalHideCallback}
      />
      <FileViewerCommon fileData={fileData} height={height} groupViewId={groupViewId} showTagModalCallback2={onShowTagModal2}/>
    </>
  );
}