import { FilearchFile, GroupItemType, StorageType } from "@/filearch_api/FilearchAPI";

export interface FileItem extends FilearchFile {
  // Group Info
  item_type: GroupItemType | null;
  folder_in: string | null;
  folder_in_id: number | null;
}