'use client'

import Modal from 'react-bootstrap/Modal';
import { useState } from "react";
import { FileItem } from './FileItem';
import { TagItem } from './TagViewItem';
import ShareTagModal from './ShareTagModal';
import FileViewerCommon from './FileViewerCommon';

export default function FileViewerModal({ show, fileItemToShow, onHideCallback, groupViewId }: { show: boolean, fileItemToShow: FileItem | undefined, onHideCallback: () => void, groupViewId: number|undefined }) {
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