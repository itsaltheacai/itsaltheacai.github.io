/**
 * 输入 sheetRows（不包含表头，全部是数据行）：
Antony 	            Dennis	        Srini	        Angad	        11	        15	        5	1
Ryan	            Raf	            Homer 	        Andus 	        14	        16	        6	1

期望输出1 newSheetRows ：
Antony + Dennis     (空)           Srini + Angad    (空)          11	        15	        5	1
Ryan + Raf          (空)           Homer + Andus    (空)          14	        16	        6	1

过程就是每行的数据里面， 两个players 合并成一个 并放在team的第一列里面


期望输出2 teamsList ：
['Antony + Dennis', 'Srini + Angad', 'Ryan + Raf', 'Homer + Andus']
即数据里面合并后的全部组列表。
 * 
 * 
 * */
export function merge2PalyersInto1Team(sheetRows: any[] = []) {
  const newSheetRows: any[] = [];
  const teamsSet = new Set<string>(); // 使用 Set 去重

  // 假设列的顺序是固定的：[team1player1, team1player2, team2player1, team2player2, team1score, team2score, court, week]
  const TEAM1_P1_IDX = "team1player1";
  const TEAM1_P2_IDX = "team1player2";
  const TEAM2_P1_IDX = "team2player1";
  const TEAM2_P2_IDX = "team2player2";
  const TEAM1_SCORE_IDX = "team1score";
  const TEAM2_SCORE_IDX = "team2score";
  const COURT_IDX = "court";
  const WEEK_IDX = "week";

  // 处理所有数据行（跳过第一行表头）
  for (let i = 1; i < sheetRows.length; i++) {
    const row = sheetRows[i];

    // 获取球员名称，清理空格和特殊标记（* 表示替补，- 表示缺席）
    const t1p1 = (row[TEAM1_P1_IDX] || "")
      .toString()
      .trim()
      .replace(/[*-]/g, "");
    const t1p2 = (row[TEAM1_P2_IDX] || "")
      .toString()
      .trim()
      .replace(/[*-]/g, "");
    const t2p1 = (row[TEAM2_P1_IDX] || "")
      .toString()
      .trim()
      .replace(/[*-]/g, "");
    const t2p2 = (row[TEAM2_P2_IDX] || "")
      .toString()
      .trim()
      .replace(/[*-]/g, "");

    // 合并队伍名称
    const team1Name = t1p1 && t1p2 ? `${t1p1} + ${t1p2}` : t1p1 || t1p2;
    const team2Name = t2p1 && t2p2 ? `${t2p1} + ${t2p2}` : t2p1 || t2p2;

    // 创建新的对象（而不是展开数组），避免产生数字索引键
    const newRow = {
      team1player1: team1Name,
      team1player2: "",
      team2player1: team2Name,
      team2player2: "",
      team1score: row[TEAM1_SCORE_IDX] || "",
      team2score: row[TEAM2_SCORE_IDX] || "",
      court: row[COURT_IDX] || "",
      week: row[WEEK_IDX] || "",
    };

    newSheetRows.push(newRow);

    // 收集队伍名称（去重，只添加非空字符串）
    if (team1Name && team1Name.trim()) {
      teamsSet.add(team1Name.trim());
    }
    if (team2Name && team2Name.trim()) {
      teamsSet.add(team2Name.trim());
    }
  }

  const teamsList = Array.from(teamsSet);

  return { newSheetRows, teamsList };
}

export const GOOGLE_SHEET_ID = "1suz76dNv0uJhefMFfbrnt18gxNN28-mbomGhUM_cSGQ";

// men's ladder league
// export const GOOGLE_SHEET_ID = "1-Ue3sQ9vPBfJaNh1zlKXPMBV22uW8MgiNdGHaOjlUEw";

export const getMatchSheetUrlBasedOnLvl = (lvl: string, type = "") => {
  let sheetId = GOOGLE_SHEET_ID;
  if (type === "mens") {
    sheetId = "1-Ue3sQ9vPBfJaNh1zlKXPMBV22uW8MgiNdGHaOjlUEw";
  }
  // return `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/'${encodeURIComponent(lvl)}'?key=AIzaSyC9hqTR13qtOoLLjnjxiVYRiw93gMpR0TU`;
  return `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/'${encodeURIComponent(lvl)}'?key=AIzaSyC9hqTR13qtOoLLjnjxiVYRiw93gMpR0TU`;
};

export const getPlayerDataSheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/'${encodeURIComponent("playerData")}'?key=AIzaSyC9hqTR13qtOoLLjnjxiVYRiw93gMpR0TU`;

export function getMatchSheetUrlInfo(level: any, type = "past_standings") {
  const googleSheetIds: any = {
    past_standings: GOOGLE_SHEET_ID,
    mens: "1-Ue3sQ9vPBfJaNh1zlKXPMBV22uW8MgiNdGHaOjlUEw",
    womens: "1-Ue3sQ9vPBfJaNh1zlKXPMBV22uW8MgiNdGHaOjlUEw",
    mixed: "1-Ue3sQ9vPBfJaNh1zlKXPMBV22uW8MgiNdGHaOjlUEw",
  };

  const sheetId = googleSheetIds[type];

  const playerDataSheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/'${encodeURIComponent("playerData")}'?key=AIzaSyC9hqTR13qtOoLLjnjxiVYRiw93gMpR0TU`;
  const matchDataSheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/'${encodeURIComponent(level)}'?key=AIzaSyC9hqTR13qtOoLLjnjxiVYRiw93gMpR0TU`;

  return { playerDataSheetUrl, matchDataSheetUrl };
}

export function getAvailableLevels(type = "past_standings") {
  const levels: any = {
    past_standings: ["3.0", "3.5", "4.0+"],
    mens: ["4.0+"],
    womens: ["4.0+"],
    mixed: ["4.0+"],
  };
  const availableLevels = levels[type];
  return availableLevels;
}

export const USE_PLAYER_DATA = false;
export const SCHEDULE_FEATURE = false;
export const PROFILE_FEATURE = false;

export const startingWeekDate = "2026-01-21";

export const lengthOfLeague = 7;
