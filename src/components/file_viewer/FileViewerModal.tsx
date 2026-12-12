'use client'

import Modal from 'react-bootstrap/Modal';
import { ChangeEvent, useEffect, useState } from "react";
import { FileItem } from './FileItem';
import styles from "./FileViewer.module.css";
import { DownloadImage } from './actions/DownloadImage';
import { Accordion, Button, Form } from 'react-bootstrap';
import { GetTagsForFile } from './actions/Tags';
import { FilearchTag } from '@/filearch_api/tag';
import TagSearch from './TagSearch';
import TagViewItem, { TagItem } from './TagViewItem';
import { AccordionEventKey } from 'react-bootstrap/esm/AccordionContext';
import ShareTagModal from './ShareTagModal';
import FileViewerCommon from './FileViewerCommon';

//const LOCAL_STORAGE_KEY_TOOL_ACTIVE_KEY = "fileViewerAccordionActiveKey";

export default function FileViewerModal({ show, fileItemToShow, onHideCallback, groupViewId }: { show: boolean, fileItemToShow: FileItem | undefined, onHideCallback: () => void, groupViewId: number|undefined }) {
  





  /* Look into moving this to FileViewerCommon.tsx
  const [activAccordionKeys, setActiveAccordionKeys] = useState<AccordionEventKey>(null);

  useEffect(() => {
    // Load state from local storage on mount
    const savedKey = localStorage.getItem(LOCAL_STORAGE_KEY_TOOL_ACTIVE_KEY);
    if (savedKey) {
      setActiveAccordionKeys(savedKey);
    }
  }, []);

  function handleAccordionSelect(eventKey: AccordionEventKey | null) {
    setActiveAccordionKeys(eventKey);
    localStorage.setItem(LOCAL_STORAGE_KEY_TOOL_ACTIVE_KEY, eventKey === null || eventKey === undefined ? "" : eventKey.toString());
  }
    */

  const [showTagModal, setShowTagModal] = useState<boolean>(false);
  const [tagModalTagData, setTagModalTagData] = useState<TagItem|undefined>(undefined);

  function showTagModalCallback2(tagData:TagItem){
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
    <Modal show={show} fullscreen={true} onHide={onHideCallback} style={{ zIndex: 9998 }}>
      <Modal.Header closeButton>
        <Modal.Title>{fileItemToShow?.original_filename}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {fileItemToShow === undefined ? 
          <span>NO IMAGE TO DISPLAY</span>:
          <FileViewerCommon fileData={fileItemToShow} height='89.7vh' groupViewId={groupViewId} showTagModalCallback2={showTagModalCallback2}/>
        }
      </Modal.Body>
    </Modal>
    </>
  );
}