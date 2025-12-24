import React from 'react'

const Card = ({ elem }) => {
  return (
    <a
      href={elem.url}
      target="_blank"
      rel="noreferrer"
      className="group"
    >
      <div
        className="
          w-64 rounded-xl overflow-hidden
          bg-white/10 backdrop-blur-md
          border border-white/10
          shadow-lg
          transition-all duration-500
          hover:scale-105 hover:shadow-2xl
        "
      >
        {/* IMAGE */}
        <div className="h-40 overflow-hidden">
          <img
            src={elem.download_url}
            alt={elem.author}
            className="
              h-full w-full object-cover
              transition-transform duration-700
              group-hover:scale-110
            "
          />
        </div>

        {/* TEXT */}
        <div className="p-4">
          <h2
            className="
              text-sm font-semibold text-white
              tracking-wide truncate
            "
          >
            {elem.author}
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Click to view image
          </p>
        </div>
      </div>
    </a>
  )
}

export default Card
