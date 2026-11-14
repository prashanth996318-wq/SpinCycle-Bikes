
const express = require('express')
const router = express.Router()
const db = require('../database')

// 1. Get all riders
router.get('/', (req, res) => {
  db.all('SELECT * FROM riders', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }

    res.status(200).json(rows)
  })
})

// 2. Get a rider by ID
router.get('/:id', (req, res) => {
  const id = req.params.id

  db.get(
    'SELECT * FROM riders WHERE rider_id = ?',
    [id],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message })
      }

      if (!row) {
        return res.status(404).json({ message: 'Rider not found' })
      }

      res.status(200).json(row)
    }
  )
})

// 3. Add a new rider
router.post('/', (req, res) => {
  const { rider_name, student_id } = req.body

  if (!rider_name || !student_id) {
    return res.status(400).json({
      message: 'Rider name and student ID are required'
    })
  }

  db.run(
    'INSERT INTO riders (rider_name, student_id) VALUES (?, ?)',
    [rider_name, student_id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message })
      }

      res.status(201).json({
        message: 'Rider added successfully',
        rider_id: this.lastID
      })
    }
  )
})

module.exports = router
