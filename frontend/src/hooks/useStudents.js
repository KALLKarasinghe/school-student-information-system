import { useCallback, useEffect, useMemo, useState } from "react";
import { studentService } from "../services/StudentService";
import { DEFAULT_PAGE_SIZE } from "../utils/constants";

/**
 * Custom React hook encapsulating Student Directory state, filtering, sorting,
 * pagination, and asynchronous loading/error states.
 */
export function useStudents(service = studentService) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  const [search, setSearchState] = useState("");
  const [grade, setGradeState] = useState("All Grades");
  const [status, setStatusState] = useState("All Statuses");
  const [sortConfig, setSortConfig] = useState({
    key: "admissionNo",
    direction: "asc",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(DEFAULT_PAGE_SIZE);

  useEffect(() => {
    let active = true;

    service
      .listStudents()
      .then((data) => {
        if (active) {
          setStudents(data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err?.message || "Failed to load student directory.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [service, refreshTick]);

  const reload = useCallback(() => {
    setLoading(true);
    setError("");
    setRefreshTick((t) => t + 1);
  }, []);

  const setSearch = useCallback((value) => {
    setSearchState(value);
    setPage(1);
  }, []);

  const setGrade = useCallback((value) => {
    setGradeState(value);
    setPage(1);
  }, []);

  const setStatus = useCallback((value) => {
    setStatusState(value);
    setPage(1);
  }, []);

  const setPageSize = useCallback((size) => {
    setPageSizeState(Number(size) || DEFAULT_PAGE_SIZE);
    setPage(1);
  }, []);

  const toggleSort = useCallback((key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setSearchState("");
    setGradeState("All Grades");
    setStatusState("All Statuses");
    setPage(1);
  }, []);

  const filteredStudents = useMemo(
    () => service.filterStudents(students, { search, grade, status }),
    [service, students, search, grade, status]
  );

  const sortedStudents = useMemo(
    () => service.sortStudents(filteredStudents, sortConfig),
    [service, filteredStudents, sortConfig]
  );

  const pagination = useMemo(
    () => service.paginateStudents(sortedStudents, page, pageSize),
    [service, sortedStudents, page, pageSize]
  );

  const totalActiveCount = useMemo(
    () => service.countActiveStudents(students),
    [service, students]
  );

  const filteredActiveCount = useMemo(
    () => service.countActiveStudents(filteredStudents),
    [service, filteredStudents]
  );

  return {
    students,
    paginatedStudents: pagination.items,
    pagination,
    loading,
    error,
    isMockMode: service.isMockMode,
    search,
    grade,
    status,
    sortConfig,
    totalCount: students.length,
    totalActiveCount,
    filteredCount: filteredStudents.length,
    filteredActiveCount,
    setSearch,
    setGrade,
    setStatus,
    setPage,
    setPageSize,
    toggleSort,
    resetFilters,
    reload,
  };
}
