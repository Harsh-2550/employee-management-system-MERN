export default function LoadingSection({ isDark }) {

    const shimmer = isDark
        ? "bg-gray-800"
        : "bg-gray-200";

    const card = isDark
        ? "bg-gray-900 border-gray-700"
        : "bg-white border-gray-200";

    const pulse = "animate-pulse";

    return (
        <div className="max-w-5xl mx-auto space-y-6">

            {/* Header Skeleton */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-2">
                    <div className={`h-7 w-52 rounded-lg ${shimmer} ${pulse}`} />
                    <div className={`h-4 w-80 max-w-full rounded-md ${shimmer} ${pulse}`} />
                </div>

                <div className={`h-10 w-44 rounded-xl ${shimmer} ${pulse}`} />
            </div>

            {/* Main Card */}
            <div className={`border rounded-2xl overflow-hidden shadow-sm ${card}`}>

                {/* Card Header */}
                <div className={`p-6 border-b ${
                    isDark
                        ? "border-gray-700 bg-gray-800/60"
                        : "border-gray-100 bg-gray-50"
                }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                        <div className="space-y-3">
                            <div className={`h-3 w-32 rounded ${shimmer} ${pulse}`} />
                            <div className={`h-6 w-64 max-w-full rounded-lg ${shimmer} ${pulse}`} />
                        </div>

                        <div className={`h-9 w-28 rounded-full ${shimmer} ${pulse}`} />

                    </div>
                </div>

                <div className="p-6 space-y-8">

                    {/* Employee Information */}
                    <section>
                        <div className={`h-5 w-48 rounded-md mb-6 ${shimmer} ${pulse}`} />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[1, 2].map(item => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className={`w-11 h-11 rounded-xl shrink-0 ${shimmer} ${pulse}`} />

                                    <div className="flex-1 space-y-2">
                                        <div className={`h-3 w-24 rounded ${shimmer} ${pulse}`} />
                                        <div className={`h-4 w-36 rounded ${shimmer} ${pulse}`} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <div className={`border-t ${isDark ? "border-gray-700" : "border-gray-100"}`} />

                    {/* Complaint Description */}
                    <section>
                        <div className={`h-5 w-56 rounded-md mb-5 ${shimmer} ${pulse}`} />

                        <div className={`rounded-xl p-5 border space-y-3 ${
                            isDark
                                ? "bg-gray-800/60 border-gray-700"
                                : "bg-gray-50 border-gray-100"
                        }`}>
                            <div className={`h-3 w-full rounded ${shimmer} ${pulse}`} />
                            <div className={`h-3 w-full rounded ${shimmer} ${pulse}`} />
                            <div className={`h-3 w-4/5 rounded ${shimmer} ${pulse}`} />
                            <div className={`h-3 w-2/3 rounded ${shimmer} ${pulse}`} />
                        </div>
                    </section>

                    {/* Admin Remark */}
                    <section>
                        <div className={`h-5 w-36 rounded-md mb-5 ${shimmer} ${pulse}`} />

                        <div className={`rounded-xl p-5 border space-y-3 ${
                            isDark
                                ? "bg-gray-800/60 border-gray-700"
                                : "bg-gray-50 border-gray-100"
                        }`}>
                            <div className={`h-3 w-full rounded ${shimmer} ${pulse}`} />
                            <div className={`h-3 w-3/4 rounded ${shimmer} ${pulse}`} />
                        </div>
                    </section>

                    {/* Timeline */}
                    <section>
                        <div className={`h-5 w-44 rounded-md mb-6 ${shimmer} ${pulse}`} />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[1, 2].map(item => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className={`w-11 h-11 rounded-xl shrink-0 ${shimmer} ${pulse}`} />

                                    <div className="flex-1 space-y-2">
                                        <div className={`h-3 w-24 rounded ${shimmer} ${pulse}`} />
                                        <div className={`h-4 w-40 rounded ${shimmer} ${pulse}`} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
