import React from "react"
import { PieChart, Pie, Tooltip, Cell } from 'recharts';

const RepoList = ({ repos }) => {
    if (!repos || repos.length === 0) return <p className="mt-4">Hiç repo bulunamadı.</p>

    const languageMap = {};

    repos.forEach(repo => {
        const lang = repo.language || "Bilinmiyor";
        if (languageMap[lang]) {
            languageMap[lang] += 1;
        } else {
            languageMap[lang] = 1;
        }
    });

    const data = Object.entries(languageMap).map(([key, value]) => ({
        name: key,
        value: value,
    }));

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
        <>
            <div className="w-screen min-h-screen flex flex-col bg-gray-100 p-4">
                <div className="relative overflow-auto w-full max-w-screen-2xl">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-700 bg-white shadow-md">
                        <thead className="text-xs uppercase bg-gray-200">
                            <tr>
                                <th className="px-6 py-3">Repo Adı</th>
                                <th className="px-6 py-3">Açıklama</th>
                                <th className="px-6 py-3">⭐ Stars</th>
                                <th className="px-6 py-3">🍴 Forks</th>
                                <th className="px-6 py-3">🧠 Dil</th>
                            </tr>
                        </thead>
                        <tbody>
                            {repos.map(repo => (
                                <tr key={repo.id} className="border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-semibold">{repo.name}</td>
                                    <td className="px-6 py-4">{repo.description || "Yok"}</td>
                                    <td className="px-6 py-4">{repo.stargazers_count}</td>
                                    <td className="px-6 py-4">{repo.forks_count}</td>
                                    <td className="px-6 py-4">{repo.language || "Bilinmiyor"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-center mt-10">
                <PieChart width={400} height={400}>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={150}
                        fill="#8884d8"
                        dataKey="value"
                        label
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </div>
        </>
    )
}

export default RepoList
