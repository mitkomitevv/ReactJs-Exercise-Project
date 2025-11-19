import { useLocation, useNavigate, useParams } from 'react-router';
import styles from './DeleteConfirmModal.module.css';

export default function DeleteConfirmModal({
    gameTitle
}) {
    const location = useLocation();
    const navigate = useNavigate();

    const { _id } = useParams()
    const resolvedTitle = gameTitle || location?.state?.gameTitle || '';

    const navigateToGameHandler = () => {
        try {
            navigate(-1);
        } catch {
            navigate(`/games/${_id}/details`);
        }
    }

    const gameDeleteHandler = async () => {
        try {
            const res = await fetch(
                `http://localhost:3030/jsonstore/games/${_id}`,
                { method: 'DELETE' }
            );

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(errText || 'Failed to delete the game');
            }

            navigate('/games');
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <div className={styles.backdrop}>
            <div className={styles.modal}>
                <h2 className={styles.title}>Delete Game</h2>

                <p className={styles.text}>
                    Are you sure you want to permanently delete
                    <span className={styles.gameTitle}> {resolvedTitle}</span>?
                </p>

                <p className={styles.warning}>
                    This action <span>cannot be undone</span>.
                </p>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={`${styles.btn} ${styles.btnCancel}`}
                        onClick={navigateToGameHandler}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className={`${styles.btn} ${styles.btnDanger}`}
                        onClick={gameDeleteHandler}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

