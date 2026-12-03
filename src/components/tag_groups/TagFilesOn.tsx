import { FilearchFile } from "@/filearch_api/FilearchAPI";
import { use } from "react";
import styles from "./TagGroups.module.css";

export default function TagFilesOn({filesTagAssignedTo}:{filesTagAssignedTo:Promise<FilearchFile[]|null>}) {
  const filesTagAssignedToFinal:FilearchFile[]|null = use(filesTagAssignedTo);

  return (
    <div className={styles.TagFileOnContainer} style={{marginTop:'10px'}}>
      <h3>Images with Tag</h3>
      <ul className={styles.TagGroupColumnCommon}>
        {filesTagAssignedToFinal?.map(f=><li key={f.id}><a href={`/main/images/${f.id}`}>{f.original_filename}</a></li>)}
      </ul>
    </div>
  );
}