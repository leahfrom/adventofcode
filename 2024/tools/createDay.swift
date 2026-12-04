// Usage (from inside the year folder, e.g. 2024/):
//   swift tools/createDay.swift [day]
import Foundation

let day =
    CommandLine.arguments.count > 1
    ? CommandLine.arguments[1] : Date().formatted(.dateTime.day(.twoDigits))

let fm = FileManager.default
let yearDir = fm.currentDirectoryPath
let toolsDir = URL(fileURLWithPath: CommandLine.arguments[0]).deletingLastPathComponent().path

let dayDir = yearDir + "/solutions/\(day)"
if !fm.fileExists(atPath: dayDir) {
    try fm.createDirectory(atPath: dayDir, withIntermediateDirectories: true)

    let templatePath = toolsDir + "/template.swift"
    let destinationPath = dayDir + "/\(day)a.swift"
    try fm.copyItem(atPath: templatePath, toPath: destinationPath)

    let testInputPath = dayDir + "/testInput.txt"
    try "".write(toFile: testInputPath, atomically: true, encoding: .utf8)

    let puzzleInputPath = dayDir + "/puzzleInput.txt"
    try "".write(toFile: puzzleInputPath, atomically: true, encoding: .utf8)

    print("Day \(day) created.")
} else {
    print("Day \(day) already exists.")
}

print("Good luck!")
